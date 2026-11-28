<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class MovieProxyController extends Controller
{
    public function search(Request $request)
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:3', 'max:100'],
        ]);

        $apiKey = config('services.omdb.key');

        if (! $apiKey) {
            return response()->json([
                'Response' => 'False',
                'Error' => 'Server OMDb API key is not configured.',
            ], 500);
        }

        try {
            $response = Http::timeout(8)->get('http://www.omdbapi.com/', [
                'apikey' => $apiKey,
                's' => $validated['q'],
            ]);

            return response()->json($response->json(), $response->status());
        } catch (ConnectionException) {
            return response()->json([
                'Response' => 'False',
                'Error' => 'Unable to reach movie service.',
            ], 502);
        }
    }

    public function details(Request $request)
    {
        $validated = $request->validate([
            'i' => ['required', 'string', 'max:50'],
        ]);

        $apiKey = config('services.omdb.key');

        if (! $apiKey) {
            return response()->json([
                'Response' => 'False',
                'Error' => 'Server OMDb API key is not configured.',
            ], 500);
        }

        try {
            $response = Http::timeout(8)->get('http://www.omdbapi.com/', [
                'apikey' => $apiKey,
                'i' => $validated['i'],
            ]);

            return response()->json($response->json(), $response->status());
        } catch (ConnectionException) {
            return response()->json([
                'Response' => 'False',
                'Error' => 'Unable to reach movie service.',
            ], 502);
        }
    }
}