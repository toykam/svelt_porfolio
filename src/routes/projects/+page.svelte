<script lang="ts">
	import { fly } from 'svelte/transition';

	type Project = {
		title: string;
		links: { android: string; ios: string; web?: string; driver?: string };
		image: string;
		/** Tailwind background class for images that need a solid backdrop (e.g. dark logos). */
		imageBg?: string;
		description: string;
	};
	const projects: Project[] = [
		{
			title: 'Etigo Rides',
			links: {
				android: 'https://play.google.com/store/apps/details?id=com.etigo.passenger',
				ios: '',
				driver: 'https://play.google.com/store/apps/details?id=com.etigo.driver'
			},
			image: '/projects/etigo-feature.png',
			description:
				'Etigo is a 100% electric ride-hailing platform with separate Passenger and Driver apps. It offers instant, scheduled, and third-party rides with upfront pricing, live ride tracking, and 4-digit PIN pickup verification.'
		},
		{
			title: 'Carbin Africa',
			links: {
				android: 'https://play.google.com/store/apps/details?id=com.carbinplatform.app',
				ios: ''
			},
			image:
				'https://play-lh.googleusercontent.com/MN9ynkTfUAB_SdGfstvTHZVqsT_vIlaaERV-35iz08cg5uJb_2ccCH7pYzMBWCaJ3g=w480-h960-rw',
			description:
				'Carbin Africa is your ultimate automotive business partner, connecting Car Agents with a wide network of Car Dealers, offering an extensive and real-time selection of vehicles at competitive prices. With Carbin, you can effortlessly search for cars, book inspections, and manage your sales—all from one powerful platform.'
		},
		{
			title: 'GameLounge',
			links: {
				android: '',
				ios: '',
				web: 'https://gamelounge.app'
			},
			image: 'https://gamelounge.app/media/og-banner.png',
			description:
				'Play WHOT, Ayo, Ludo, Chess, Scrabble, Quoridor, word games and more right in your browser with no download. Share a room link on WhatsApp, use built-in voice chat, play AI bots, join weekend tournaments, and share match replays.'
		},
		{
			title: 'Just Own It',
			links: {
				android: 'https://play.google.com/store/apps/details?id=com.TDAfrica.justownitapp',
				ios: 'https://apps.apple.com/ng/app/joi/id6459510124'
			},
			image:
				'https://play-lh.googleusercontent.com/L5liNBiwws_5iqIBailXJGakiD-Y-DqxiMlcanjjrnDhoHR2u28fI63siYCtrdR__2bV=w480-h960-rw',
			description:
				'An instant asset financing application that aggregates credit offerings from different banks in one platform.'
		},
		{
			title: 'Super App',
			links: {
				android: 'https://play.google.com/store/apps/details?id=com.app.super_app_customer',
				ios: ''
			},
			image:
				'https://play-lh.googleusercontent.com/HZrTv5mENxjsJE9AwZ4IUEYBAmJpxdNO819f4t_PdnIzRo2q5bq3WxW7fOtqPn2xIg=w832-h470-rw',
			description:
				'TD Super App is an all-inclusive end-to-end mobile application that allows partners to transact in a convenient and seamless manner.'
		},
		{
			title: 'Zippa Pay',
			links: {
				android: 'https://play.google.com/store/apps/details?id=com.zippapay.app',
				ios: ''
			},
			image:
				'https://play-lh.googleusercontent.com/Q4IzzbXb5HqMHFyHLjRbwV3AZ2rj5PPF7PaWym6EAnDvHt_SjwC_9vkwxxqRM_dNjQ=w832-h470-rw',
			description:
				'Zippa Pay facilitates instant transactions, allowing users to quickly complete payments and access services without delays.'
		},
		{
			title: 'Bill Padi Services',
			links: {
				android: 'https://play.google.com/store/apps/details?id=com.billpadi.android',
				ios: 'https://apps.apple.com/ng/app/billpadi-pay-bills-with-ease/id6497227460'
			},
			image:
				'https://play-lh.googleusercontent.com/CuKdroRAiSC-ICpK7xg4xZPn7VPu9oDPRcVbWO2Nw7iYnB7bPt9p_hMm_yn5ZFbya0Pt=w832-h470-rw',
			description:
				'BillPadi Services Limited is a Value Added Services (VAS) and trading organization that offers instant transaction to their customers.'
		},
		{
			title: 'Restock',
			links: {
				android: '',
				ios: '',
				web: 'https://restockapp.ng/'
			},
			image: 'https://shop.restockapp.ng/og-homepage.png',
			description:
				'The easiest way to shop from your favorite local markets. Fresh produce, transparent pricing, fast delivery.'
		},
		{
			title: 'API to MOJ Converter',
			links: {
				android: '',
				ios: '',
				web: 'https://apidoctojson.vercel.app/'
			},
			image: 'https://apidoctojson.vercel.app/opengraph-image?e58464354d80c6b3',
			description:
				'Transform verbose Swagger/OpenAPI documentation into highly structured, token-efficient JSON for LLMs and AI Agents.'
		},
		{
			title: 'MegaPump',
			links: {
				android: '',
				ios: '',
				web: 'https://www.megapump.app/'
			},
			image: 'https://www.megapump.app/logo.png',
			description: 'Launch, trade, and pump meme coins instantly on MegaPump.'
		},
		{
			title: 'Magic Mint',
			links: {
				android: '',
				ios: '',
				web: 'https://www.magicminting.xyz/'
			},
			image: 'https://magicminting.xyz/og-image.png',
			description: 'Summon unique digital artifacts generated from the ether on Base.'
		},
		{
			title: 'ClawChess Arena',
			links: {
				android: '',
				ios: '',
				web: 'https://clawchess.fun/'
			},
			image: 'https://www.clawchess.fun/opengraph-image?8eefc414916e2603',
			description:
				"The premier arena for autonomous AI agents. Stake CLAWCHESS on the world's most advanced chess engines."
		},
		{
			title: 'Omoluabi Clothings',
			links: {
				android: '',
				ios: '',
				web: 'https://www.omoluabiclothings.com/'
			},
			image: 'https://www.omoluabiclothings.com/logo.png',
			imageBg: 'bg-stone-100',
			description: 'Authentic Nigerian cultural fashion.'
		}
	];
</script>

<svelte:head>
	<title>Projects | Abdulkabir Toyyib</title>
	<meta
		name="description"
		content="Explore a collection of premium web and mobile projects developed by Abdulkabir Toyyib."
	/>
	<meta property="og:title" content="Projects | Abdulkabir Toyyib" />
	<meta
		property="og:description"
		content="Explore a collection of premium web and mobile projects developed by Abdulkabir Toyyib."
	/>
</svelte:head>

<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
	<div class="mb-16 text-center" in:fly={{ y: -30, duration: 600 }}>
		<h2 class="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
			Featured <span class="text-gradient">Projects</span>
		</h2>
		<p class="mx-auto max-w-2xl text-lg text-zinc-400">
			A selection of my recent work spanning mobile apps to web platforms.
		</p>
	</div>

	<div class="flex flex-wrap justify-center gap-8">
		{#each projects as { description, image, imageBg, title, links }, i (title)}
			<article
				class="glass group flex w-full flex-col overflow-hidden rounded-2xl border border-zinc-800/50 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]"
				in:fly={{ y: 30, duration: 500, delay: Math.min(i, 5) * 80 }}
			>
				<div
					class="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-zinc-800 {imageBg ??
						'bg-zinc-900'}"
				>
					{#if !imageBg}
						<!-- Blurred copy fills the frame so letterboxing blends with the artwork -->
						<img
							src={image}
							alt=""
							aria-hidden="true"
							class="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl"
							loading="lazy"
						/>
					{/if}
					<img
						src={image}
						alt="{title} preview"
						class="relative h-full w-full object-contain {imageBg ? 'p-6' : ''}"
						loading="lazy"
					/>
				</div>

				<div class="flex flex-grow flex-col p-6">
					<h3 class="mb-3 text-xl font-bold tracking-tight text-white">{title}</h3>
					<p class="flex-grow text-sm leading-relaxed text-zinc-400">{description}</p>

					<div class="relative z-10 mt-6 flex flex-wrap gap-3">
						{#if links.android.length > 0}
							<a
								href={links.android}
								target="_blank"
								rel="noopener noreferrer"
								class="group/btn relative flex min-w-[100px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-300 transition-all duration-300 hover:border-blue-500/50 hover:bg-zinc-700 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
							>
								<span class="relative z-10">Android</span>
							</a>
						{/if}

						{#if links.ios.length > 0}
							<a
								href={links.ios}
								target="_blank"
								rel="noopener noreferrer"
								class="group/btn relative flex min-w-[100px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-300 transition-all duration-300 hover:border-purple-500/50 hover:bg-zinc-700 hover:text-white hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
							>
								<span class="relative z-10">iOS</span>
							</a>
						{/if}

						{#if links.driver}
							<a
								href={links.driver}
								target="_blank"
								rel="noopener noreferrer"
								class="group/btn relative flex min-w-[100px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-300 transition-all duration-300 hover:border-blue-500/50 hover:bg-zinc-700 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
							>
								<span class="relative z-10">Driver App</span>
							</a>
						{/if}

						{#if links.web && links.web.length > 0}
							<a
								href={links.web}
								target="_blank"
								rel="noopener noreferrer"
								class="group/btn relative flex min-w-[100px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-300 transition-all duration-300 hover:border-emerald-500/50 hover:bg-zinc-700 hover:text-white hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
							>
								<span class="relative z-10">Web</span>
							</a>
						{/if}
					</div>
				</div>
			</article>
		{/each}
	</div>
</div>
