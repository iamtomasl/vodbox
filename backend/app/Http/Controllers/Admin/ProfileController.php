<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Admin\AdminResource;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request): AdminResource
    {
        return new AdminResource($request->user());
    }
}
