<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;

/**
 * Public endpoints for the website's contact, volunteer and donation forms.
 *
 * All reject requests that fill the hidden "website" field, which people never see but
 * spam bots usually complete, and are rate limited (see AppServiceProvider).
 */
class FormSubmissionController extends Controller
{
    public const TOPICS = ['General enquiry', 'Partnership', 'Volunteering', 'Careers', 'Donations'];

    public const DONATION_FUNDS = ['general' => 'General', 'zakat' => 'Zakat', 'sadqah' => 'Sadqah'];

    public const DONATION_FREQUENCIES = ['once' => 'One-time', 'monthly' => 'Monthly'];

    public const DONATION_CURRENCIES = ['PKR', 'USD', 'AED'];

    public const DONATION_PAYMENT_METHODS = ['bank_transfer' => 'Bank transfer / deposit', 'cheque_pickup' => 'Cheque or cash pickup'];

    public function contact(Request $request): JsonResponse
    {
        $data = $request->validate([
            'website' => ['prohibited'],
            'topic' => ['required', 'in:'.implode(',', self::TOPICS)],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:200'],
            'phone' => ['nullable', 'string', 'max:40'],
            'subject' => ['required', 'string', 'max:180'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
        ]);

        Submission::create([
            'type' => 'contact',
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
            'subject' => $data['subject'],
            'message' => $data['message'],
            'data' => ['topic' => $data['topic']],
            'files' => [],
        ]);

        return response()->json(['message' => 'Thank you. Your message has been sent to the PEN team.'], 201);
    }

    public function volunteer(Request $request): JsonResponse
    {
        $data = $request->validate([
            'website' => ['prohibited'],
            'name' => ['required', 'string', 'max:120'],
            'mobile' => ['required', 'string', 'max:40', 'regex:/^\+?[0-9 ()-]{7,}$/'],
            'father_name' => ['required', 'string', 'max:120'],
            'cnic' => ['required', 'string', 'regex:/^\d{5}-?\d{7}-?\d$/'],
            'email' => ['required', 'email', 'max:200'],
            'institution' => ['nullable', 'string', 'max:200'],
            'degree' => ['nullable', 'string', 'max:200'],
            'address' => ['required', 'string', 'max:500'],
            'message' => ['nullable', 'string', 'max:2000'],
            'documents' => ['nullable', 'array', 'max:5'],
            'documents.*' => ['file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
        ], [], ['father_name' => 'father name', 'cnic' => 'CNIC', 'documents.*' => 'document']);

        $files = array_map(fn (UploadedFile $file) => [
            'name' => $file->getClientOriginalName(),
            'path' => $file->store('submissions/'.now()->format('Y/m'), 'local'),
            'size' => $file->getSize(),
        ], $request->file('documents', []));

        Submission::create([
            'type' => 'volunteer',
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['mobile'],
            'subject' => 'Volunteer application',
            'message' => $data['message'] ?? null,
            'data' => [
                'father_name' => $data['father_name'],
                'cnic' => $data['cnic'],
                'institution' => $data['institution'] ?? null,
                'degree' => $data['degree'] ?? null,
                'address' => $data['address'],
            ],
            'files' => $files,
        ]);

        return response()->json(['message' => 'Thank you. Your application has been sent to the PEN team.'], 201);
    }

    /**
     * A donation pledge: no money is taken on the website. The donor pays by bank transfer or
     * arranges a cheque or cash pickup, and the PEN team follows up from the admin inbox.
     */
    public function donation(Request $request): JsonResponse
    {
        $data = $request->validate([
            'website' => ['prohibited'],
            'purpose' => ['required', 'string', 'max:120'],
            'frequency' => ['required', 'in:'.implode(',', array_keys(self::DONATION_FREQUENCIES))],
            'currency' => ['required', 'in:'.implode(',', self::DONATION_CURRENCIES)],
            'amount' => ['required', 'integer', 'min:1', 'max:100000000'],
            'fund' => ['required', 'in:'.implode(',', array_keys(self::DONATION_FUNDS))],
            'first_name' => ['required', 'string', 'max:80'],
            'last_name' => ['required', 'string', 'max:80'],
            'email' => ['required', 'email', 'max:200'],
            'phone' => ['required', 'string', 'max:40', 'regex:/^\+?[0-9 ()-]{7,}$/'],
            'country' => ['required', 'string', 'max:80'],
            'province' => ['nullable', 'string', 'max:80'],
            'city' => ['required', 'string', 'max:80'],
            'postal_code' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:500'],
            'payment_method' => ['required', 'in:'.implode(',', array_keys(self::DONATION_PAYMENT_METHODS))],
            'message' => ['nullable', 'string', 'max:1000'],
        ], [], ['first_name' => 'first name', 'last_name' => 'last name', 'postal_code' => 'postal code', 'payment_method' => 'payment method']);

        $amount = $data['currency'].' '.number_format($data['amount']);
        $frequency = self::DONATION_FREQUENCIES[$data['frequency']];
        $fund = self::DONATION_FUNDS[$data['fund']];

        $submission = Submission::create([
            'type' => 'donation',
            'name' => $data['first_name'].' '.$data['last_name'],
            'email' => $data['email'],
            'phone' => $data['phone'],
            'subject' => "{$amount} ({$frequency}) · {$fund}",
            'message' => $data['message'] ?? null,
            'data' => [
                'purpose' => $data['purpose'],
                'amount' => $amount,
                'frequency' => $frequency,
                'fund' => $fund,
                'payment_method' => self::DONATION_PAYMENT_METHODS[$data['payment_method']],
                'country' => $data['country'],
                'province' => $data['province'] ?? null,
                'city' => $data['city'],
                'postal_code' => $data['postal_code'] ?? null,
                'address' => $data['address'] ?? null,
            ],
            'files' => [],
        ]);

        return response()->json([
            'message' => 'Your donation details have been sent to the PEN team.',
            'reference' => 'PEN-'.str_pad((string) $submission->id, 5, '0', STR_PAD_LEFT),
        ], 201);
    }
}
