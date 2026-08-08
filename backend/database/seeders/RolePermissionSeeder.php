<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'admin']);
        }

        Role::firstOrCreate(['name' => 'superadmin', 'guard_name' => 'admin']);

        $editorInChief = Role::firstOrCreate(['name' => 'editor-in-chief', 'guard_name' => 'admin']);
        $editorInChief->syncPermissions($permissions);

        $editor = Role::firstOrCreate(['name' => 'editor', 'guard_name' => 'admin']);
        $editor->syncPermissions([]);
    }
}
