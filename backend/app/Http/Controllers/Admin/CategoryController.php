<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Admin\CategoryResource;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    private const SORTABLE_COLUMNS = ['name', 'shows_count', 'episodes_count', 'articles_count', 'created_at'];

    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 15), 5), 100);

        $sort = $request->string('sort')->toString();
        $sortColumn = ltrim($sort, '-') ?: 'name';
        $sortDirection = str_starts_with($sort, '-') ? 'desc' : 'asc';

        if (! in_array($sortColumn, self::SORTABLE_COLUMNS, true)) {
            $sortColumn = 'name';
            $sortDirection = 'asc';
        }

        $categories = Category::query()
            ->withCount(['shows', 'episodes', 'articles'])
            ->when($request->filled('search'), fn ($query) => $query->where('name', 'like', '%' . $request->string('search') . '%'))
            ->orderBy($sortColumn, $sortDirection)
            ->paginate($perPage)
            ->withQueryString();

        return CategoryResource::collection($categories);
    }
}
