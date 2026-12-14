<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f5f3ed">
    <title>Le Carnet - mes articles</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>

<body style="background-color: var(--paper); color: var(--ink);">
    @if (! request()->routeIs('login', 'register'))
        <x-header />
    @endif
    <main>
        {{ $slot }}
    </main>
</body>

</html>
