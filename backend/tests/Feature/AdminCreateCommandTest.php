<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminCreateCommandTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        putenv('ADMIN_PASSWORD');
        parent::tearDown();
    }

    public function test_it_reads_the_password_from_the_environment(): void
    {
        putenv('ADMIN_PASSWORD=a-long-enough-password');

        $this->artisan('admin:create', ['email' => 'cron@example.org'])->assertExitCode(0);

        $user = User::where('email', 'cron@example.org')->firstOrFail();
        $this->assertTrue(Hash::check('a-long-enough-password', $user->password));
    }

    public function test_it_rejects_a_short_password_from_the_environment(): void
    {
        putenv('ADMIN_PASSWORD=short');

        $this->artisan('admin:create', ['email' => 'cron@example.org'])->assertExitCode(1);

        $this->assertDatabaseMissing('users', ['email' => 'cron@example.org']);
    }
}
