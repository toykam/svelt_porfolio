<script lang="ts">
	import Icon from '@iconify/svelte';
	import { fade, fly, scale } from 'svelte/transition';
	import { socials } from '$lib/socials';
	let iconSize = 2;

	const skills = [
		{ icon: 'skill-icons:flutter-light', name: 'Flutter' },
		{ icon: 'skill-icons:nodejs-light', name: 'Node.js' },
		{ icon: 'skill-icons:php-light', name: 'PHP' },
		{ icon: 'skill-icons:javascript', name: 'JavaScript' },
		{ icon: 'skill-icons:typescript', name: 'TypeScript' },
		{ icon: 'skill-icons:svelte', name: 'Svelte' },
		{ icon: 'skill-icons:mysql-light', name: 'MySQL' },
		{ icon: 'skill-icons:mongodb', name: 'MongoDB' },
		{ icon: 'skill-icons:graphql-light', name: 'GraphQL' },
		{ icon: 'skill-icons:aws-light', name: 'AWS' }
	];
</script>

<svelte:head>
	<title>Abdulkabir Toyyib | Software Engineer</title>
	<meta
		name="description"
		content="Portfolio of Abdulkabir Toyyib, a Software Engineer crafting modern web and mobile applications."
	/>
	<meta property="og:title" content="Abdulkabir Toyyib | Software Engineer" />
	<meta
		property="og:description"
		content="Portfolio of Abdulkabir Toyyib, a Software Engineer crafting modern web and mobile applications."
	/>
</svelte:head>

<div class="flex min-h-[80vh] w-full flex-col items-center justify-center py-12">
	<div class="flex w-full max-w-4xl flex-col items-center space-y-10">
		<!-- Glowing Profile Image -->
		<div class="group relative" in:scale={{ duration: 700, delay: 200 }}>
			<div
				class="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-50 blur transition duration-1000 group-hover:opacity-100 group-hover:duration-200"
			></div>
			<img
				class="relative z-10 h-40 w-40 rounded-full border-4 border-zinc-900 object-cover shadow-2xl"
				src="/favicon.png"
				alt="Abdulkabir Toyyib"
			/>
		</div>

		<div class="space-y-6 text-center">
			<h1
				class="mb-4 text-5xl font-extrabold tracking-tight text-white sm:text-7xl"
				in:fly={{ y: 50, duration: 800, delay: 400 }}
			>
				Abdulkabir <span class="text-gradient">Toyyib</span>
			</h1>

			<p
				class="mx-auto max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
				in:fade={{ duration: 800, delay: 600 }}
			>
				Results-driven software engineer with expertise in mobile and web app development. Proven
				track record of delivering innovative solutions and exceeding client expectations. Strong
				problem-solver and team player.
			</p>
		</div>

		<!-- Calls to action -->
		<div
			class="flex flex-col items-center gap-4 sm:flex-row"
			in:fly={{ y: 30, duration: 600, delay: 700 }}
		>
			<a
				href="/projects"
				class="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-purple-700/40"
			>
				View my work
			</a>
			<a
				href="mailto:kabirtoyyib19@gmail.com"
				class="rounded-full border border-zinc-700 bg-zinc-900/60 px-7 py-3 text-sm font-semibold text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-500 hover:text-white"
			>
				Get in touch
			</a>
		</div>

		<!-- Social Links -->
		<div
			class="glass flex items-center justify-center gap-6 rounded-full p-4"
			in:fly={{ y: 30, duration: 600, delay: 800 }}
		>
			{#each socials as social (social.label)}
				<a
					href={social.href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={social.label}
					title={social.label}
					class="text-zinc-400 transition-all duration-300 hover:scale-110 {social.hover}"
				>
					<Icon icon={social.icon} width="{iconSize}em" height="{iconSize}em" />
				</a>
			{/each}
		</div>

		<!-- Tech Stack section -->
		<div class="mt-12 w-full" in:fade={{ duration: 600, delay: 900 }}>
			<p class="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-zinc-500">
				Technologies I Work With
			</p>

			<div class="mx-auto flex max-w-3xl flex-wrap justify-center gap-4 sm:gap-6">
				{#each skills as skill, i (skill.name)}
					<div
						class="glass flex h-24 w-24 flex-col items-center justify-center gap-2 rounded-xl p-4 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] sm:h-28 sm:w-28"
						in:scale={{ duration: 400, delay: 900 + i * 40 }}
					>
						<Icon icon={skill.icon} width="2.5em" height="2.5em" />
						<span class="text-xs font-medium text-zinc-400">{skill.name}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
