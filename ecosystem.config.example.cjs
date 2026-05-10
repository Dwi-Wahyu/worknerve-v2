module.exports = {
	apps: [
		{
			name: 'worknerve-v2',
			script: 'build/index.js', // Output path for adapter-node
			instances: 'max',
			exec_mode: 'cluster',
			autorestart: true,
			watch: false,
			max_memory_restart: '1G',
			env: {
				NODE_ENV: 'production',
				PORT: 7000,
				ORIGIN: 'http://localhost:7000',
				DATABASE_URL: 'local.db',
				BETTER_AUTH_SECRET: '487078c3-ce50-4648-aad6-175780a963aa'
			}
		}
	]
};
