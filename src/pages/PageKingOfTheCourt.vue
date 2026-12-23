<script setup>
import { usePageTitle, absoluteUrl } from '@/composables/usePageTitle';
import KnowledgeHeader from '@/components/knowledge/KnowledgeHeader.vue';
import WeeklyWinnersTable from '@/components/promo/WeeklyWinnersTable.vue';

const season = 2026;
const description = `DraftKings King of the Court results for the ${season} NBA season: date, slate, prize pot, winner, points plus rebounds plus assists, and payout.`;
usePageTitle(`DraftKings King of the Court Winners (${season})`, description, {
    breadcrumbs: [{ name: 'DraftKings King of the Court Winners', path: '/king-of-the-court' }],
    schema: {
        '@type': 'WebPage',
        name: `DraftKings King of the Court Winners (${season} NBA Season)`,
        description,
        url: absoluteUrl('/king-of-the-court'),
    },
});

const dates = [
    {
        date: '10/21',
        eligibleGames: '11 games',
        pot: '$5M',
        winner: 'Anthony Edwards / Ty Jerome',
        pra: 45,
        payout: '$824',
    },
    {
        date: '10/27',
        eligibleGames: '4 games',
        pot: '$1M',
        winner: 'Luka Doncic',
        pra: 55,
        payout: '$21',
    },
    {
        date: '11/10',
        eligibleGames: '6 games',
        pot: '$1M',
        winner: 'Franz Wagner',
        pra: 47,
        payout: '$159',
    },
    {
        date: '11/17',
        eligibleGames: '5 games',
        pot: '$1M',
        winner: 'Quentin Grimes / Brice Sensabaugh',
        pra: 56,
        payout: '$11.6K',
    },
    {
        date: '11/24',
        eligibleGames: '3 games',
        pot: '$1M',
        winner: 'Jayson Tatum',
        pra: 55,
        payout: '$126',
    },
    {
        date: '12/1',
        eligibleGames: '8 games',
        pot: '$1M',
        winner: 'Scottie Barnes',
        pra: 52,
        payout: '$155',
    },
    {
        date: '12/15',
        eligibleGames: '2 games',
        pot: '$1M',
        winner: 'Victor Wembanyama',
        pra: 52,
        payout: '$37',
    },
    {
        date: '12/22',
        eligibleGames: '3 games',
        pot: '$1M',
        winner: 'Immanuel Quickley',
        pra: 49,
        payout: '$657',
    },
];
</script>

<template>
    <article class="w-full py-12">
        <section class="px-6">
            <div class="prose mx-auto max-w-4xl">
                <KnowledgeHeader>DraftKings King of the Court Winners ({{ season }})</KnowledgeHeader>
                <p>Track each King of the Court date, slate, prize pot, winning player, PRA, and payout. PRA is points plus rebounds plus assists.</p>
                <p>Also see <RouterLink to="/kotez">King of the End Zone winners</RouterLink>.</p>
            </div>
        </section>

        <section class="mt-8 px-6">
            <div class="mx-auto max-w-4xl">
                <WeeklyWinnersTable
                    :weeks="dates"
                    caption="King of the Court winners, 2026 season"
                    first-column-label="Date"
                    first-column-key="date"
                    games-label="Slate"
                    stat-label="PRA"
                    stat-key="pra"
                />
            </div>
        </section>
    </article>
</template>
