<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request) // Changez Request en LoginRequest
    {
        $request->authenticate(); // Cette méthode vient maintenant de LoginRequest

        $request->session()->regenerate();

        // Redirection basée sur le rôle
        $user = $request->user();
        
        return match($user->role) {
            'admin' => redirect()->intended(route('dashboard')),
            'professionnel' => redirect()->intended(route('professional.dashboard')),
            'patient' => redirect()->intended(route('patient.space')),
            'garde_malade' => redirect()->intended(route('garde_malade.space')),
            default => redirect('/'),
        };
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}