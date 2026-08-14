<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Category\DestroyRequest;
use App\Http\Requests\Admin\Category\StoreRequest;
use App\Http\Requests\Admin\Category\UpdateRequest;
use App\Http\Resources\Admin\CategoryResource;
use App\Models\Category;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Validation\ValidationException;

class CategoryController extends Controller
{
    private const SORTABLE_COLUMNS = ['name', 'shows_count', 'episodes_count', 'articles_count', 'created_at'];

    public function index(Request $request): JsonResponse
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

        return CategoryResource::collection($categories)->response();
    }

    public function store(StoreRequest $request): JsonResponse
    {
        $category = Category::create($request->validated());

        return new CategoryResource($category->loadCount(['shows', 'episodes', 'articles']))
            ->response()
            ->setStatusCode(201);
    }

    public function update(UpdateRequest $request, Category $category): JsonResponse
    {
        $category->update($request->validated());

        return new CategoryResource($category->loadCount(['shows', 'episodes', 'articles']))
            ->response();
    }

    public function destroy(DestroyRequest $request, Category $category): Response
    {
        try {
            $category->delete();
        } catch (QueryException $e) {
            if (($e->errorInfo[1] ?? null) !== 1451) {
                throw $e;
            }

            throw ValidationException::withMessages([
                'category' => [__('categories.cannot_delete_in_use')],
            ]);
        }

        return response()->noContent();
    }
}
