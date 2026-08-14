<?php

namespace App\Policies;

use App\Models\Admin;
use App\Models\Category;

class CategoryPolicy
{
    public function create(Admin $admin): bool
    {
        return $admin->can('categories.create');
    }

    public function update(Admin $admin, Category $category): bool
    {
        return $admin->can('categories.edit');
    }

    public function delete(Admin $admin, Category $category): bool
    {
        return $admin->can('categories.delete');
    }
}
