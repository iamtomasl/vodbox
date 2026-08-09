<?php

namespace App\Console\Commands;

use App\Models\Admin;
use App\Models\Role;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use function Laravel\Prompts\error;
use function Laravel\Prompts\info;
use function Laravel\Prompts\password;
use function Laravel\Prompts\select;
use function Laravel\Prompts\text;

#[Signature('admin:create')]
#[Description('Create a new admin account')]
class CreateAdminCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $roles = Role::where('guard_name', 'admin')->pluck('name');

        if ($roles->isEmpty()) {
            error('No roles found. Run the database seeder first.');

            return self::FAILURE;
        }

        $name = text(
            label: 'Name',
            required: true,
        );

        $email = text(
            label: 'Email',
            required: true,
            validate: fn (string $value) => Validator::make(
                ['email' => $value],
                ['email' => ['required', 'email', 'unique:admins,email']],
            )->errors()->first('email') ?: null,
        );

        $password = $this->promptForPassword();

        $locale = select(
            label: 'Locale',
            options: array_combine(
                config('vodbox.locales.supported'),
                config('vodbox.locales.supported'),
            ),
            default: config('vodbox.locales.default'),
        );

        $role = select(
            label: 'Role',
            options: $roles->all(),
        );

        $admin = Admin::make([
            'name' => $name,
            'email' => $email,
            'password' => Hash::make($password),
            'locale' => $locale,
        ]);

        $admin->email_verified_at = now();
        $admin->save();

        $admin->assignRole($role);

        info("Admin \"{$admin->name}\" created successfully.");

        return self::SUCCESS;
    }

    private function promptForPassword(): string
    {
        while (true) {
            $password = password(
                label: 'Password',
                required: true,
                validate: fn (string $value) => strlen($value) < 8
                    ? 'Password must be at least 8 characters long.'
                    : null,
            );

            $confirmation = password(
                label: 'Confirm Password',
                required: true,
            );

            if ($password === $confirmation) {
                return $password;
            }

            error('Passwords do not match. Please try again.');
        }
    }
}
