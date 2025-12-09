<?php

use Illuminate\Support\Facades\Route;

// This "catch-all" route accepts any path and passes it to the Vue app
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '.*');