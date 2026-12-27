<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f5f3ed">
    <link rel="icon" type="image/svg+xml" href="{{ rtrim(config('app.frontend_url'), '/') }}/le-carnet-monogram-compact.svg">
    <title>@yield('title', 'Le Carnet — idées, articles et expériences')</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>

<body style="background-color: var(--paper); color: var(--ink);">
    @if (! request()->routeIs('login', 'register'))
        <x-header />
    @endif
    {{ $slot }}
    @if (! request()->routeIs('login', 'register'))
        <x-footer />
    @endif
</body>

</html>
