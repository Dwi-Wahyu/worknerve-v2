import { sql, relations } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { user } from './auth.schema';

export const task = sqliteTable('task', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	title: text('title').notNull(),
	description: text('description'),
	priority: integer('priority').notNull().default(1), // 0: Low, 1: Medium, 2: High, 3: Critical
	status: text('status').notNull().default('Pending'), // Pending, In Progress, Blocked, Completed, Cancelled
	startDate: integer('start_date', { mode: 'timestamp_ms' }),
	dueDate: integer('due_date', { mode: 'timestamp_ms' }),
	createdAt: integer('created_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => new Date())
		.notNull()
});

export const server = sqliteTable('server', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	name: text('name').notNull(),
	ip: text('ip'),
	description: text('description'),
	createdAt: integer('created_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => new Date())
		.notNull()
});

export const application = sqliteTable('application', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	serverId: text('server_id').references(() => server.id, { onDelete: 'set null' }),
	name: text('name').notNull(),
	description: text('description'),
	logo: text('logo'),
	publicUrl: text('public_url'),
	port: integer('port'),
	createdAt: integer('created_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => new Date())
		.notNull()
});

export const credential = sqliteTable('credential', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	serverId: text('server_id').references(() => server.id, { onDelete: 'set null' }),
	applicationId: text('application_id').references(() => application.id, { onDelete: 'set null' }),
	key: text('key').notNull(),
	value: text('value').notNull(),
	description: text('description'),
	createdAt: integer('created_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => new Date())
		.notNull()
});

export const note = sqliteTable('note', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	serverId: text('server_id').references(() => server.id, { onDelete: 'set null' }),
	applicationId: text('application_id').references(() => application.id, { onDelete: 'set null' }),
	title: text('title').notNull(),
	content: text('content').notNull(),
	createdAt: integer('created_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.notNull(),
	updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
		.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
		.$onUpdate(() => new Date())
		.notNull()
});

// Relations
export const userRelations = relations(user, ({ many }) => ({
	tasks: many(task),
	servers: many(server),
	applications: many(application),
	credentials: many(credential),
	notes: many(note)
}));

export const taskRelations = relations(task, ({ one }) => ({
	user: one(user, { fields: [task.userId], references: [user.id] })
}));

export const serverRelations = relations(server, ({ one, many }) => ({
	user: one(user, { fields: [server.userId], references: [user.id] }),
	applications: many(application),
	credentials: many(credential),
	notes: many(note)
}));

export const applicationRelations = relations(application, ({ one, many }) => ({
	user: one(user, { fields: [application.userId], references: [user.id] }),
	server: one(server, { fields: [application.serverId], references: [server.id] }),
	credentials: many(credential),
	notes: many(note)
}));

export const credentialRelations = relations(credential, ({ one }) => ({
	user: one(user, { fields: [credential.userId], references: [user.id] }),
	server: one(server, { fields: [credential.serverId], references: [server.id] }),
	application: one(application, { fields: [credential.applicationId], references: [application.id] })
}));

export const noteRelations = relations(note, ({ one }) => ({
	user: one(user, { fields: [note.userId], references: [user.id] }),
	server: one(server, { fields: [note.serverId], references: [server.id] }),
	application: one(application, { fields: [note.applicationId], references: [application.id] })
}));

export * from './auth.schema';
