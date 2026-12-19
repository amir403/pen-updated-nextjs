'use client';

import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Banknote, Check, Copy, HandCoins, Landmark, Lock} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useSiteContent} from '@/components/site-content-provider';
import {submitDonation, type DonationResult} from '@/app/form-actions';
import {formatDonationAmount as money} from '@/lib/donations';
import {mailtoHref} from '@/lib/site-settings';

/** What the sponsorship calculator hands over when the visitor continues from it. */
export type DonationPreset = {purpose:string;amount:number;frequency:'once'|'monthly'};

const currencies = ['PKR','USD','AED'] as const;
type Currency = typeof currencies[number];
const presetAmounts:Record<Currency,number[]> = {PKR:[2500,5000,10000,30000,60000],USD:[25,50,100,250,500],AED:[100,250,500,1000,2000]};
const funds = [['general','General'],['zakat','Zakat'],['sadqah','Sadqah']] as const;
const countries = ['Pakistan','United Arab Emirates','Saudi Arabia','United Kingdom','United States','Canada','Qatar','Oman','Kuwait','Bahrain','Australia','Germany','Other'];
const provinces = ['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','Islamabad Capital Territory','Gilgit-Baltistan','Azad Kashmir'];
const paymentMethods = [
  {value:'bank_transfer',title:'Bank transfer / deposit',text:'Transfer to PEN’s bank account. Account details appear when you finish.',Icon:Landmark},
  {value:'cheque_pickup',title:'Cheque or cash pickup',text:'Our team will contact you to arrange a cheque or cash collection.',Icon:Banknote},
] as const;
const generalPurpose = 'General education';
const steps = ['Amount','Your details','Payment'];
/** The step each field is on, to return the visitor to the first field the API rejected. */
const fieldStep:Record<string,number> = {purpose:0,frequency:0,currency:0,amount:0,fund:0,first_name:1,last_name:1,email:1,phone:1,country:1,province:1,city:1,postal_code:1,address:1,payment_method:2,message:2};

export function DonationForm({preset}:{preset?:DonationPreset|null}) {
  const {donations,sponsorships,bankAccounts,contact,formsEnabled} = useSiteContent();
  const purposes = [generalPurpose,donations.child_title,...sponsorships.map(option=>option.title)];
  const [step,setStep] = useState(0);
  const [purpose,setPurpose] = useState(preset?.purpose??generalPurpose);
  const [frequency,setFrequency] = useState<'once'|'monthly'>(preset?.frequency??'once');
  const [currency,setCurrency] = useState<Currency>('PKR');
  const [amount,setAmount] = useState(String(preset?.amount??presetAmounts.PKR[1]));
  const [otherAmount,setOtherAmount] = useState(preset?!presetAmounts.PKR.includes(preset.amount):false);
  const [fund,setFund] = useState('general');
  const [country,setCountry] = useState('Pakistan');
  const [paymentMethod,setPaymentMethod] = useState('bank_transfer');
  const [sending,setSending] = useState(false);
  const [result,setResult] = useState<DonationResult|null>(null);
  const [copied,setCopied] = useState('');
  const stepRefs = useRef<(HTMLFieldSetElement|null)[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const value = Number(amount);
  const validAmount = /^\d{1,9}$/.test(amount) && value>0;
  const amountLabel = `${currency} ${validAmount?money(value):'—'}`;
  const suggestion = currency==='PKR' && suggestedAmount(purpose);

  function suggestedAmount(title:string) {
    if(title===donations.child_title)return donations.child_amount;
    return sponsorships.find(option=>option.title===title)?.amount ?? 0;
  }

  // Focus the step heading after moving between steps, so keyboard and screen reader users follow.
  useEffect(()=>{ if(moved.current)headingRef.current?.focus(); },[step,result]);

  function chooseCurrency(next:Currency) {
    setCurrency(next);
    if(!otherAmount)setAmount(String(presetAmounts[next][1]));
  }
  function choosePurpose(next:string) {
    setPurpose(next);
    const suggested = suggestedAmount(next);
    if(suggested&&currency==='PKR'){setAmount(String(suggested));setOtherAmount(!presetAmounts.PKR.includes(suggested));}
  }
  function goTo(next:number) {
    moved.current = true;
    setStep(next);
  }
  // The form is noValidate so hidden later steps do not block it; each step is checked on its own.
  function stepIsValid() {
    const fields = Array.from(stepRefs.current[step]?.elements ?? []) as HTMLInputElement[];
    return fields.every(field=>field.reportValidity());
  }
  async function submit(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!stepIsValid())return;
    if(step<2){goTo(step+1);return}
    const form = new FormData(event.currentTarget);
    if(!formsEnabled){
      const lines = [`Purpose: ${purpose}`,`Amount: ${amountLabel} (${frequency==='monthly'?'monthly':'one-time'})`,`Fund: ${funds.find(([key])=>key===fund)?.[1]}`,`Payment: ${paymentMethods.find(method=>method.value===paymentMethod)?.title}`,'',`Name: ${form.get('first_name')} ${form.get('last_name')}`,`Phone: ${form.get('phone')}`,`City: ${form.get('city')}, ${country}`,'',String(form.get('message')??'')];
      window.location.href = mailtoHref(contact.email,`Donation: ${amountLabel}`,lines.join('\n'));
      moved.current = true;
      setResult({ok:true,draft:true});
      return;
    }
    setSending(true);
    const response = await submitDonation(form).catch(():DonationResult=>({unavailable:true}));
    setSending(false);
    moved.current = true;
    if(!response.ok&&response.errors){
      const first = Math.min(...Object.keys(response.errors).map(name=>fieldStep[name]??2));
      setStep(first);
    }
    setResult(response);
  }
  async function copy(text:string) {
    try{await navigator.clipboard.writeText(text);setCopied(text);setTimeout(()=>setCopied(''),2500)}
    catch{window.prompt('Copy',text)}
  }

  if(result?.ok)return <div className="donate-form donate-form--done" aria-live="polite">
    <span className="donate-form-check"><Check size={26} aria-hidden="true"/></span>
    <h3 ref={headingRef} tabIndex={-1}>{result.draft?'Your email draft is ready.':'Thank you for your generosity.'}</h3>
    {result.draft
      ?<p>Send the email from your email app so the PEN team receives your details. It has not been sent by this website.</p>
      :<p>{result.message} {paymentMethod==='cheque_pickup'?'Our team will contact you to arrange the collection.':'Please complete your transfer using the details below.'}</p>}
    {result.reference&&<p className="donate-form-reference">Your reference: <strong>{result.reference}</strong><br/><small>Please include it in your transfer description.</small></p>}
    <p className="donate-form-total"><span>{purpose}</span><strong>{amountLabel}</strong><small>{frequency==='monthly'?'Monthly':'One-time'} · {funds.find(([key])=>key===fund)?.[1]}</small></p>
    {paymentMethod==='bank_transfer'&&<div className="donate-form-banks">{bankAccounts.map(bank=><dl key={bank.iban}>
      <div><dt>Bank</dt><dd>{bank.name}</dd></div>
      <div><dt>Account title</dt><dd>{donations.account_title}</dd></div>
      <div><dt>Account number</dt><dd>{bank.number}</dd></div>
      <div><dt>IBAN</dt><dd className="iban">{bank.iban} <button type="button" onClick={()=>copy(bank.iban)} aria-label={`Copy IBAN ${bank.iban}`}>{copied===bank.iban?<Check size={14} aria-hidden="true"/>:<Copy size={14} aria-hidden="true"/>}</button></dd></div>
      {bank.swift&&<div><dt>SWIFT</dt><dd>{bank.swift}</dd></div>}
    </dl>)}</div>}
    <Button type="button" variant="outline" onClick={()=>{moved.current=true;setResult(null);setStep(0);}}>Make another donation</Button>
  </div>;

  return <form className="donate-form" onSubmit={submit} noValidate aria-labelledby="donate-form-heading">
    <ol className="donate-form-steps" aria-label="Donation steps">{steps.map((label,index)=><li key={label} aria-current={index===step?'step':undefined} className={index<step?'done':undefined}><span>{index<step?<Check size={13} aria-hidden="true"/>:index+1}</span>{label}</li>)}</ol>
    <h3 id="donate-form-heading" ref={headingRef} tabIndex={-1} className="sr-only">{`Step ${step+1} of 3: ${steps[step]}`}</h3>

    <fieldset ref={element=>{stepRefs.current[0]=element}} hidden={step!==0} className="donate-form-step">
      <legend className="sr-only">Choose your donation amount</legend>
      <label className="donate-form-label" htmlFor="donation-purpose">I would like to support</label>
      <select id="donation-purpose" name="purpose" className="donate-form-select" value={purpose} onChange={event=>choosePurpose(event.target.value)}>{purposes.map(title=><option key={title}>{title}</option>)}</select>
      <div className="donate-form-toggle" role="radiogroup" aria-label="How often">{([['once','Give once'],['monthly','Monthly']] as const).map(([key,label])=><label key={key}><input type="radio" name="frequency" value={key} checked={frequency===key} onChange={()=>setFrequency(key)}/><span>{label}</span></label>)}</div>
      <div className="donate-form-toggle donate-form-toggle--3" role="radiogroup" aria-label="Currency">{currencies.map(code=><label key={code}><input type="radio" name="currency" value={code} checked={currency===code} onChange={()=>chooseCurrency(code)}/><span>{code}</span></label>)}</div>
      <div className="donate-form-amounts" role="radiogroup" aria-label="Amount">
        {presetAmounts[currency].map(preset=><label key={preset}><input type="radio" name="amount-choice" checked={!otherAmount&&value===preset} onChange={()=>{setOtherAmount(false);setAmount(String(preset));}}/><span>{currency==='PKR'?'Rs':currency+' '}{money(preset)}</span></label>)}
        <label><input type="radio" name="amount-choice" checked={otherAmount} onChange={()=>setOtherAmount(true)}/><span>Other</span></label>
      </div>
      {otherAmount&&<div className="donate-form-field"><label htmlFor="donation-amount">Amount in {currency}</label><input id="donation-amount" type="number" inputMode="numeric" min={1} max={100000000} step={1} required value={amount} onChange={event=>setAmount(event.target.value)} autoFocus/></div>}
      <input type="hidden" name="amount" value={validAmount?String(value):''}/>
      <p className="donate-form-hint">{suggestion?`Suggested for ${purpose}: PKR ${money(suggestion)}${suggestion===donations.child_amount?' per child, per year':''}.`:'Your gift supports PEN’s work in public schools.'}</p>
      <div className="donate-form-toggle donate-form-toggle--3" role="radiogroup" aria-label="Type of giving">{funds.map(([key,label])=><label key={key}><input type="radio" name="fund" value={key} checked={fund===key} onChange={()=>setFund(key)}/><span>{label}</span></label>)}</div>
    </fieldset>

    <fieldset ref={element=>{stepRefs.current[1]=element}} hidden={step!==1} className="donate-form-step donate-form-grid">
      <legend className="sr-only">Your details</legend>
      <Field name="first_name" label="First name" autoComplete="given-name" errors={result?.errors}/>
      <Field name="last_name" label="Last name" autoComplete="family-name" errors={result?.errors}/>
      <Field name="email" label="Email" type="email" autoComplete="email" errors={result?.errors}/>
      <Field name="phone" label="Contact number" type="tel" autoComplete="tel" pattern="\+?[0-9 \(\)\-]{7,}" errors={result?.errors}/>
      <div className="donate-form-field"><label htmlFor="donation-country">Country *</label><select id="donation-country" name="country" className="donate-form-select" value={country} onChange={event=>setCountry(event.target.value)} autoComplete="country-name">{countries.map(name=><option key={name}>{name}</option>)}</select></div>
      {country==='Pakistan'
        ?<div className="donate-form-field"><label htmlFor="donation-province">Province</label><select id="donation-province" name="province" className="donate-form-select" defaultValue=""><option value="">Select province</option>{provinces.map(name=><option key={name}>{name}</option>)}</select></div>
        :<Field name="province" label="State / province" required={false} autoComplete="address-level1" errors={result?.errors}/>}
      <Field name="city" label="City" autoComplete="address-level2" errors={result?.errors}/>
      <Field name="postal_code" label="Postal code" required={false} autoComplete="postal-code" errors={result?.errors}/>
      <div className="donate-form-field donate-form-wide"><label htmlFor="donation-address">Address</label><textarea id="donation-address" name="address" rows={2} maxLength={500} autoComplete="street-address"/></div>
    </fieldset>

    <fieldset ref={element=>{stepRefs.current[2]=element}} hidden={step!==2} className="donate-form-step">
      <legend className="donate-form-label">Preferred payment method</legend>
      <div className="donate-form-methods">{paymentMethods.map(({value:key,title,text,Icon})=><label key={key}><input type="radio" name="payment_method" value={key} checked={paymentMethod===key} onChange={()=>setPaymentMethod(key)}/><Icon size={22} aria-hidden="true"/><span><strong>{title}</strong><small>{text}</small></span></label>)}</div>
      <div className="donate-form-field"><label htmlFor="donation-message">Message (optional)</label><textarea id="donation-message" name="message" rows={3} maxLength={1000}/></div>
      <p className="donate-form-total"><span>{purpose}</span><strong>{amountLabel}</strong><small>{frequency==='monthly'?'Monthly':'One-time'} · {funds.find(([key])=>key===fund)?.[1]}</small></p>
    </fieldset>

    <div className="form-honeypot" aria-hidden="true"><label htmlFor="donation-website">Website</label><input id="donation-website" name="website" tabIndex={-1} autoComplete="off"/></div>
    {result&&!result.ok&&<div role="alert" className="form-status form-status--error"><p>{result.unavailable?'Your details could not be sent right now. Please try again, or use the bank details below.':result.message}</p>{result.errors&&<ul>{Object.values(result.errors).map(messages=><li key={messages[0]}>{messages[0]}</li>)}</ul>}</div>}
    <div className="donate-form-actions">
      {step>0&&<Button type="button" variant="outline" onClick={()=>goTo(step-1)}><ArrowLeft size={16} aria-hidden="true"/>Back</Button>}
      <Button type="submit" className="pen-button" disabled={sending||(step===0&&!validAmount)}>{step<2?<>Continue<ArrowRight size={16} aria-hidden="true"/></>:sending?'Sending…':formsEnabled?<>Donate {amountLabel}<HandCoins size={16} aria-hidden="true"/></>:<>Open email draft<ArrowRight size={16} aria-hidden="true"/></>}</Button>
    </div>
    <p className="donate-form-secure"><Lock size={13} aria-hidden="true"/>{formsEnabled?'No card details are collected here. Your details go only to the PEN team.':'This form opens an email draft to the PEN team; nothing is sent by this website.'}</p>
  </form>;
}

function Field({name,label,type='text',required=true,autoComplete,pattern,errors}:{name:string;label:string;type?:string;required?:boolean;autoComplete?:string;pattern?:string;errors?:Record<string,string[]>}) {
  const id = 'donation-'+name.replace('_','-');
  const error = errors?.[name]?.[0];
  return <div className="donate-form-field"><label htmlFor={id}>{label}{required?' *':''}</label><input id={id} name={name} type={type} required={required} maxLength={name==='email'?200:80} autoComplete={autoComplete} pattern={pattern} aria-invalid={error?true:undefined} aria-describedby={error?id+'-error':undefined}/>{error&&<small id={id+'-error'} className="donate-form-error">{error}</small>}</div>;
}
