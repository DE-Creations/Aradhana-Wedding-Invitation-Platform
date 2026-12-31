@php
    $seated  = $tables->sum('taken');
    $waiting = $guests->whereNull('table_name')->sum('size');
    $names   = array_values(array_filter([$wedding->groom_name, $wedding->bride_name]));
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{{-- The title becomes the file name when saved as PDF. --}}
<title>Seating Chart{{ $names ? ' - ' . implode(' & ', $names) : '' }}</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=Poppins:wght@400;500;600&family=Abhaya+Libre:wght@400;600;700&family=Noto+Serif+Tamil:wght@400;600;700&family=Noto+Sans+Sinhala:wght@400;500;600&family=Noto+Sans+Tamil:wght@400;500;600&display=swap">
<style>
    @page {
        size: A4 portrait;
        margin: 13mm 12mm 16mm;
        /* Filling these boxes replaces the browser's own date, title and address lines. */
        @top-left { content: " "; }
        @top-center { content: " "; }
        @top-right { content: " "; }
        @bottom-center { content: " "; }
        @bottom-left { content: "Prepared with Aradhana \00B7  {{ now()->format('j F Y') }}"; font: 7.5pt Poppins, sans-serif; color: #9A875F; }
        @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 7.5pt Poppins, sans-serif; color: #9A875F; }
    }
    :root {
        --serif: 'Cormorant Garamond', 'Abhaya Libre', 'Noto Serif Tamil', serif;
        --sans: 'Poppins', 'Noto Sans Sinhala', 'Noto Sans Tamil', sans-serif;
    }
    * { box-sizing: border-box; }
    body { margin: 0; background: #EFE9DD; font: 8.5pt/1.4 var(--sans); color: #3A3024; font-variant-numeric: lining-nums; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
    td { overflow-wrap: anywhere; }

    .toolbar { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 20px; background: #FFFFFF; box-shadow: 0 1px 8px rgba(74, 56, 24, 0.15); font-size: 13px; }
    .toolbar button { flex-shrink: 0; padding: 10px 20px; border: 0; border-radius: 8px; background: linear-gradient(135deg, #C99A3F, #DDB970); font: 600 13px var(--sans); color: #FFFFFF; cursor: pointer; }
    .sheet { width: 100%; max-width: 210mm; margin: 24px auto; padding: 13mm 12mm; background: #FFFFFF; box-shadow: 0 6px 30px rgba(74, 56, 24, 0.18); }

    .header { padding: 6mm 6mm 5mm; border: 1px solid #C9A96E; outline: 0.5px solid #E6D6B4; outline-offset: -4px; text-align: center; }
    .header img { display: block; height: 17mm; margin: 0 auto; }
    .eyebrow { margin-top: 1mm; font-size: 7pt; letter-spacing: 0.35em; text-transform: uppercase; color: #A58340; }
    h1 { margin: 1mm 0 0; font: 600 27pt/1.25 var(--serif); color: #4A3818; overflow-wrap: anywhere; }
    h1 .amp { font-style: italic; font-weight: 500; color: #C09A4F; }
    .date { font: italic 500 13pt var(--serif); color: #7A6335; }

    .stats { display: grid; grid-template-columns: repeat(4, 1fr); margin: 4mm 0 5mm; border: 1px solid #E6D6B4; background: #FBF5E9; }
    .stats div { padding: 2mm; text-align: center; border-left: 1px solid #E6D6B4; }
    .stats div:first-child { border-left: 0; }
    .stats strong { display: block; font: 700 17pt/1.1 var(--serif); font-variant-numeric: lining-nums; color: #4A3818; }
    .stats span { font-size: 6.5pt; letter-spacing: 0.08em; text-transform: uppercase; color: #8A7340; }

    .cards { columns: 2; column-gap: 5mm; }
    .card { break-inside: avoid; margin-bottom: 5mm; border: 1px solid #C9A96E; }
    .card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2mm 3mm; background: #4A3818; border-bottom: 2px solid #C9A96E; color: #FFFFFF; }
    .card-head h2 { margin: 0; font: 700 14pt/1.25 var(--serif); font-variant-numeric: lining-nums; overflow-wrap: anywhere; }
    .card-head span { flex-shrink: 0; font-size: 7pt; color: #EBD9AE; }
    .over { padding: 1.2mm; text-align: center; font-size: 7.5pt; font-weight: 600; color: #B03030; }
    .card th { padding: 1.5mm 1.8mm; background: #FBF5E9; border-bottom: 1px solid #E6D6B4; font-size: 5.8pt; color: #8A7340; }
    .card td { padding: 1.7mm 1.8mm; border-bottom: 1px solid #EFE5CF; }
    .card tr:last-child td { border-bottom: 0; }
    .card tbody tr:nth-child(even) td { background: #FDFAF3; }
    .no { width: 8mm; text-align: center; }
    td.no { color: #A58340; }
    .side { width: 13mm; }
    td.side { font-size: 7.5pt; color: #7A6335; }
    .num { width: 14mm; text-align: center; }
    td.num { font-weight: 600; }
    .box { display: inline-block; width: 3.6mm; height: 3.6mm; border: 1px solid #A58340; vertical-align: middle; }
    .empty { margin: 0; padding: 4mm; text-align: center; font-style: italic; color: #A99A7C; }

    .guest-list { break-before: page; }
    .guest-list > h2 { margin: 0; text-align: center; font: 600 21pt/1.2 var(--serif); color: #4A3818; }
    .hint { margin: 1mm 0 4mm; text-align: center; color: #8A7340; }
    .index thead { display: table-header-group; }
    .index tr { break-inside: avoid; }
    .index th { padding: 2mm 2.5mm; background: #4A3818; font-size: 6.5pt; color: #FFFFFF; }
    .index td { padding: 1.7mm 2.5mm; border-bottom: 1px solid #EADFC8; }
    .index tbody tr:nth-child(even) td { background: #FDFAF3; }
    .index .num { width: 20mm; }
    .index .place { width: 55mm; }
    .index td.place { font-weight: 600; color: #7A5A1E; }
    .index td.unseated { font-weight: 400; font-style: italic; color: #B03030; }

    @media screen and (max-width: 700px) {
        .sheet { margin: 0; padding: 16px; box-shadow: none; }
        .cards { columns: 1; }
        .index .place { width: 32%; }
    }
    @media print {
        body { background: none; }
        .toolbar { display: none; }
        .sheet { max-width: none; margin: 0; padding: 0; box-shadow: none; }
    }
</style>
</head>
<body>
    <div class="toolbar">
        <span>To keep a copy, choose "Save as PDF" in the print window.</span>
        <button type="button" onclick="window.print()">Print or save as PDF</button>
    </div>

    <main class="sheet">
        <header class="header">
            <img src="{{ asset('images/logo.png') }}" alt="">
            <div class="eyebrow">Seating Chart</div>
            <h1>
                @foreach ($names as $name)
                    {{ $name }}@if (! $loop->last) <span class="amp">&amp;</span>@endif
                @endforeach
            </h1>
            @if ($eventDate)
                <div class="date">{{ $eventDate->format('l, j F Y') }}</div>
            @endif
        </header>

        <div class="stats">
            <div><strong>{{ $tables->count() }}</strong><span>Tables</span></div>
            <div><strong>{{ $tables->sum('seat_count') }}</strong><span>Total seats</span></div>
            <div><strong>{{ $seated }}</strong><span>People seated</span></div>
            <div><strong>{{ $waiting }}</strong><span>Waiting for a seat</span></div>
        </div>

        <div class="cards">
            @foreach ($tables as $table)
                <section class="card">
                    <div class="card-head">
                        <h2>{{ $table['table_name'] }}</h2>
                        <span>{{ $table['taken'] }} of {{ $table['seat_count'] }} seats</span>
                    </div>
                    @if ($table['taken'] > $table['seat_count'])
                        <div class="over">{{ $table['taken'] - $table['seat_count'] }} more than this table holds</div>
                    @endif
                    @if ($table['parties']->isNotEmpty())
                        <table>
                            <thead><tr><th class="no">No.</th><th>Guest</th><th class="side">Side</th><th class="num">People</th><th class="num">Arrived</th></tr></thead>
                            <tbody>
                                @foreach ($table['parties'] as $party)
                                    <tr>
                                        <td class="no">{{ $loop->iteration }}</td>
                                        <td>{{ $party['guest_name'] }}</td>
                                        <td class="side">{{ ucfirst($party['side'] ?? '') }}</td>
                                        <td class="num">{{ $party['size'] }}</td>
                                        <td class="num"><span class="box"></span></td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    @else
                        <p class="empty">No one seated yet</p>
                    @endif
                </section>
            @endforeach
        </div>
        @if ($tables->isEmpty())
            <p class="empty">No tables have been created yet.</p>
        @endif

        @if ($guests->isNotEmpty())
            <section class="guest-list">
                <h2>Guest List, A to Z</h2>
                <p class="hint">For the entrance: find the guest, tick them in, and guide them to their table.</p>
                <table class="index">
                    <thead><tr><th>Guest</th><th class="num">People</th><th class="place">Table</th><th class="num">Arrived</th></tr></thead>
                    <tbody>
                        @foreach ($guests as $guest)
                            <tr>
                                <td>{{ $guest['guest_name'] }}</td>
                                <td class="num">{{ $guest['size'] }}</td>
                                <td class="place {{ $guest['table_name'] ? '' : 'unseated' }}">{{ $guest['table_name'] ?? 'No table yet' }}</td>
                                <td class="num"><span class="box"></span></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </section>
        @endif
    </main>

    <script>
        // Wait for the fonts so names never print in a fallback face.
        window.addEventListener('load', () => document.fonts.ready.then(() => window.print()));
    </script>
</body>
</html>
