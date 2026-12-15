// Editorial summaries of PEN's published About, CEO Message and Core Values pages.
export type PurposeCard={title:string;text:string};
export const purposeCards:PurposeCard[] = [
 {"title": "Our mission", "text": "To provide free and quality education to all children, aiming to achieve a literate, developed, prosperous and enlightened Pakistani nation that plays a responsible role in the world. PEN strives to create a conducive school environment that nurtures ethical, socially responsible and forward-looking future citizens of Pakistan, with the help of trained and compassionate teachers dedicated to nation-building through quality education."},
 {"title": "Our goal", "text": "By adopting technology and modern techniques in teaching and learning, PEN aims to have more than one million children in PEN-adopted schools and to reach at least five million children as regular users of PEN-technology educational tools."},
];
export type JourneyItem={year:string;title:string;text:string;href?:string|null;label?:string|null};
export const journey:JourneyItem[] = [
 {"year": "2005", "title": "PEN established", "text": "Company inception. PEN established.", "href": null, "label": null},
 {"year": "2010", "title": "PEN Adoption Model initiated", "text": "23 schools adopted in Lahore, and one tent school converted into PEN Pakpur Girls High School, Shahgarh, Muzaffargarh.", "href": "/our-work#pen", "label": "Explore the PEN model"},
 {"year": "2016", "title": "PEIMA Project", "text": "PEN begins its public-private partnership with the Punjab Education Initiatives Management Authority.", "href": "/our-work#peima", "label": "Explore the PEIMA model"},
 {"year": "2019", "title": "PEN Academy launched", "text": "PEN Academy launched, a collective impact initiative using ICTs.", "href": "/pen-academy", "label": "Discover PEN Academy"},
 {"year": "Expansion", "title": "More than 26 districts", "text": "Expanded to more than 26 districts; multiple community development projects started for the welfare and grooming of marginalized children.", "href": "/explore-our-schools", "label": "Explore our schools"},
];
export type CoreValue={title:string;summary:string;text:string;icon:string};
/** Icon keys for values; each maps to one icon on the About page and one on the Core Values page. */
export const valueIcons=['responsibility','governance','impact','transparency','community','learning'] as const;
export const coreValues:CoreValue[] = [
 {"title": "Social responsibility", "summary": "Basic education is a fundamental right of every child.", "text": "Basic education is a fundamental right of every child. Since the public sector is failing to provide it, intervention by the private sector is a social responsibility of all, in order to develop a modern, forward-looking nation.", "icon": "responsibility"},
 {"title": "Corporate governance", "summary": "Transparent, ethical and accountable operations.", "text": "PEN’s operations are transparent, ethical and accountable, ensuring that all activities are conducted with integrity and professionalism. This governance framework builds trust among stakeholders and ensures the sustainability of PEN’s initiatives.", "icon": "governance"},
 {"title": "High impact", "summary": "Reach the masses through the public school system, with the focus on the classroom.", "text": "The interventions must be high impact and reach the masses through the public school system. While maintaining a minimum acceptable standard of physical facilities, the focus is on what is going on in the classroom.", "icon": "impact"},
 {"title": "Radical transparency", "summary": "Accountable to all stakeholders, sharing all information with them.", "text": "PEN keeps itself accountable to all stakeholders and shares all information with them.", "icon": "transparency"},
];
export type AccountabilityLink={title:string;text:string;href:string};
export const accountabilityLinks:AccountabilityLink[] = [
  {title:'Publications',text:'Explore published reports and updates.',href:'/publications'},
  {title:'Corporate information',text:'Find organisational documents and records.',href:'/corporate-information'},
  {title:'Our supporters',text:'Meet the partners behind the work.',href:'/our-donors-supporters'},
];

export type AboutText={
  story_image:string;story_since:string;story_heading:string;story_highlight:string;story_text:string[];
  ceo_photo:string;ceo_name:string;ceo_role:string;ceo_heading:string;ceo_message:string[];ceo_source_url:string|null;
};
export const aboutText:AboutText = {
  story_image:'/images/IMG_4631.jpg',
  story_since:'2005',
  story_heading:'Potential is everywhere.',
  story_highlight:'Opportunity should be too.',
  story_text:["Progressive Education Network (PEN) is a professionally managed, non-profit organization set up in 2005 to provide free quality education by adopting floundering government schools and modernizing the public education system through digital interventions for students from underprivileged backgrounds.", "PEN was founded by seven close friends in 2005: educationalists, bankers, professionals and businessmen. It started by adopting schools in Lahore and Karachi, where the Board of Directors is based; these schools were funded by the Board as a proof of concept.", "PEN is a non-profit company registered with the Securities and Exchange Commission of Pakistan (SECP) under Section 42 of the Companies Ordinance 1984. It is certified by the Pakistan Center for Philanthropy (PCP) and ISO 9001 for compliance with best practices in internal governance, financial management and program delivery."],
  ceo_photo:'/images/ceo-ezgif.com-resize.jpg',
  ceo_name:'Dr. Muhammad Najeeb Khan',
  ceo_role:'CEO, Progressive Education Network',
  ceo_heading:'Unlocking potential, together.',
  ceo_message:["As CEO of Progressive Education Network (PEN), I feel consciously thrilled to achieve its challenging objectives. PEN envisions to create a conducive learning environment, improving school infrastructure, imparting quality education and transforming the minds of teachers and children. The holistic development of children studying in public schools is the ultimate mission of PEN.", "PEN Management and school staff are committed to carry out their roles with openness and efficiency. I would like to emphasize accountability and transparency for my managers, teachers, and administrative staff. It is our prime responsibility to ensure that funds are prudently utilized and activities are effectively implemented for the sake of achieving academic success. The essence of my role as CEO of PEN is not limited to administrative tasks, but extends to work collaboratively with all the stakeholders and unleash the potential of children, teachers and the public sector at large."],
  ceo_source_url:'https://pen.org.pk/ceo-message/',
};
