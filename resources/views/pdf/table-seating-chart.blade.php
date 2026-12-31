<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Seating Chart</title>
<style>
    /* Rendered by dompdf: tables for layout, no flexbox or grid. */
    @page { margin: 40px 42px 52px; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Helvetica, Arial, sans-serif; font-size: 10.5px; color: #3A3024; }
    table { width: 100%; border-collapse: collapse; }

    .frame { position: fixed; top: -22px; right: -24px; bottom: -34px; left: -24px; border: 1px solid #C9A96E; }
    .frame-inner { position: fixed; top: -18px; right: -20px; bottom: -30px; left: -20px; border: 0.5px solid #E6D6B4; }
    .footer { position: fixed; right: 0; bottom: -24px; left: 0; font-size: 8px; color: #9A875F; }
    .footer td.page { text-align: right; }
    .footer .page-number:after { content: counter(page); }

    .header { text-align: center; }
    .header img { height: 46px; }
    .eyebrow { margin-top: 6px; font-size: 8.5px; letter-spacing: 3px; text-transform: uppercase; color: #A58340; }
    h1 { margin: 5px 0 0; font-family: Times, serif; font-size: 31px; font-weight: normal; line-height: 1.1; color: #4A3818; }
    h1 .amp { font-style: italic; color: #C09A4F; }
    .date { margin-top: 5px; font-family: Times, serif; font-size: 13px; font-style: italic; color: #7A6335; }
    .rule { width: 90px; margin: 10px auto 0; border-top: 1px solid #C9A96E; }

    .stats { margin: 14px 0 16px; background: #FBF5E9; border: 1px solid #E6D6B4; }
    .stats td { width: 25%; padding: 8px 4px; text-align: center; border-left: 1px solid #E6D6B4; }
    .stats td:first-child { border-left: none; }
    .stats strong { display: block; font-family: Times, serif; font-size: 19px; color: #4A3818; }
    .stats span { font-size: 8px; letter-spacing: 1px; text-transform: uppercase; color: #8A7340; }

    .layout > tbody > tr > td { width: 50%; padding: 0 0 14px; vertical-align: top; }
    .layout > tbody > tr > td.left { padding-right: 7px; }
    .layout > tbody > tr > td.right { padding-left: 7px; }
    .card { border: 1px solid #C9A96E; background: #FFFFFF; }
    .card-head { background: #4A3818; }
    .card-head td { padding: 9px 11px; color: #FFFFFF; vertical-align: middle; }
    .card-head .name { font-family: Times, serif; font-size: 17px; font-weight: bold; }
    .card-head .count { width: 82px; font-size: 9px; text-align: right; color: #EBD9AE; }
    .gold { height: 2px; background: #C9A96E; }
    .over { padding: 5px; text-align: center; font-size: 9px; font-weight: bold; color: #B03030; }

    .parties th { padding: 6px 7px; background: #FBF5E9; border-bottom: 1px solid #E6D6B4; font-size: 7.5px; letter-spacing: 0.8px; text-align: left; text-transform: uppercase; color: #8A7340; }
    .parties td { padding: 7px; border-bottom: 1px solid #EFE5CF; vertical-align: middle; }
    .parties tr.alt td { background: #FDFAF3; }
    .parties .no { width: 24px; text-align: center; color: #A58340; }
    .parties .side { width: 46px; }
    .parties td.side { font-size: 9px; color: #7A6335; }
    .parties .num { width: 46px; text-align: center; font-weight: bold; }
    .parties .tick { width: 48px; text-align: center; }
    .box { display: inline-block; width: 11px; height: 11px; border: 1px solid #A58340; }
    .empty { padding: 14px; text-align: center; font-style: italic; color: #A99A7C; }

    .guest-list { page-break-before: always; }
    h2 { margin: 0; text-align: center; font-family: Times, serif; font-size: 23px; font-weight: normal; color: #4A3818; }
    .hint { margin: 4px 0 12px; text-align: center; color: #8A7340; }
    .index th { padding: 7px 8px; background: #4A3818; font-size: 8px; letter-spacing: 1px; text-align: left; text-transform: uppercase; color: #FFFFFF; }
    .index td { padding: 6px 8px; border-bottom: 1px solid #EADFC8; }
    .index tr.alt td { background: #FDFAF3; }
    .index .num { width: 60px; text-align: center; }
    .index .place { width: 170px; font-weight: bold; color: #7A5A1E; }
    .index .unseated { font-weight: normal; font-style: italic; color: #B03030; }
</style>
</head>
<body>
    @php
        $seated  = $tables->sum('taken');
        $waiting = $guests->whereNull('table_name')->sum('size');
        $names   = array_filter([$wedding->groom_name, $wedding->bride_name]);
        $logo    = public_path('images/logo.png');
    @endphp

    <div class="frame"></div>
    <div class="frame-inner"></div>
    <div class="footer">
        <table><tr>
            <td>Prepared with Aradhana &middot; {{ now()->format('j F Y') }}</td>
            <td class="page">Page <span class="page-number"></span></td>
        </tr></table>
    </div>

    <div class="header">
        @if (is_file($logo))
            <img src="data:image/png;base64,{{ base64_encode(file_get_contents($logo)) }}" alt="">
        @endif
        <div class="eyebrow">Seating Chart</div>
        <h1>
            @foreach ($names as $name)
                {{ $name }}@if (! $loop->last) <span class="amp">&amp;</span>@endif
            @endforeach
        </h1>
        @if ($eventDate)
            <div class="date">{{ $eventDate->format('l, j F Y') }}</div>
        @endif
        <div class="rule"></div>
    </div>

    <table class="stats"><tr>
        <td><strong>{{ $tables->count() }}</strong><span>Tables</span></td>
        <td><strong>{{ $tables->sum('seat_count') }}</strong><span>Total seats</span></td>
        <td><strong>{{ $seated }}</strong><span>People seated</span></td>
        <td><strong>{{ $waiting }}</strong><span>Waiting for a seat</span></td>
    </tr></table>

    @if ($tables->isNotEmpty())
        <table class="layout">
            @foreach ($tables->chunk(2) as $pair)
                <tr>
                    @foreach ($pair as $table)
                        <td class="{{ $loop->first ? 'left' : 'right' }}">
                            <div class="card">
                                <table class="card-head"><tr>
                                    <td class="name">{{ $table['table_name'] }}</td>
                                    <td class="count">{{ $table['taken'] }} of {{ $table['seat_count'] }} seats</td>
                                </tr></table>
                                <div class="gold"></div>
                                @if ($table['taken'] > $table['seat_count'])
                                    <div class="over">{{ $table['taken'] - $table['seat_count'] }} more than this table holds</div>
                                @endif

                                @if ($table['parties']->isNotEmpty())
                                    <table class="parties">
                                        <tr><th class="no">No.</th><th>Guest</th><th class="side">Side</th><th class="num">People</th><th class="tick">Arrived</th></tr>
                                        @foreach ($table['parties'] as $party)
                                            <tr class="{{ $loop->even ? 'alt' : '' }}">
                                                <td class="no">{{ $loop->iteration }}</td>
                                                <td>{{ $party['guest_name'] }}</td>
                                                <td class="side">{{ ucfirst($party['side'] ?? '') }}</td>
                                                <td class="num">{{ $party['size'] }}</td>
                                                <td class="tick"><span class="box"></span></td>
                                            </tr>
                                        @endforeach
                                    </table>
                                @else
                                    <div class="empty">No one seated yet</div>
                                @endif
                            </div>
                        </td>
                    @endforeach
                    @if ($pair->count() === 1)
                        <td class="right"></td>
                    @endif
                </tr>
            @endforeach
        </table>
    @else
        <p class="empty">No tables have been created yet.</p>
    @endif

    @if ($guests->isNotEmpty())
        <div class="guest-list">
            <h2>Guest List, A to Z</h2>
            <div class="hint">For the entrance: find the guest, tick them in, and guide them to their table.</div>
            <table class="index">
                <thead><tr><th>Guest</th><th class="num">People</th><th class="place" style="color: #FFFFFF">Table</th><th class="num">Arrived</th></tr></thead>
                <tbody>
                    @foreach ($guests as $guest)
                        <tr class="{{ $loop->even ? 'alt' : '' }}">
                            <td>{{ $guest['guest_name'] }}</td>
                            <td class="num">{{ $guest['size'] }}</td>
                            <td class="place {{ $guest['table_name'] ? '' : 'unseated' }}">{{ $guest['table_name'] ?? 'No table yet' }}</td>
                            <td class="num"><span class="box"></span></td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif
</body>
</html>
