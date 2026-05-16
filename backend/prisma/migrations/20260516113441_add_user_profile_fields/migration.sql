-- CreateTable
CREATE TABLE "activities" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "bitrix_activity_id" BIGINT NOT NULL,
    "activity_type" VARCHAR(255),
    "subject" VARCHAR(500),
    "owner_type" VARCHAR(100),
    "owner_id" BIGINT,
    "responsible_user_id" BIGINT,
    "completed" BOOLEAN DEFAULT false,
    "activity_date" TIMESTAMP(6),
    "bitrix_created_at" TIMESTAMP(6),
    "bitrix_updated_at" TIMESTAMP(6),
    "synced_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "raw_data" JSONB,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_context_memory" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "user_id" UUID,
    "session_id" UUID,
    "summarized_context" TEXT,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ai_context_memory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_messages" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "session_id" UUID,
    "sender_type" VARCHAR(50),
    "message" TEXT NOT NULL,
    "metadata" JSONB,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_sessions" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "user_id" UUID,
    "session_title" VARCHAR(500),
    "started_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "last_message_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contacts" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "bitrix_contact_id" BIGINT NOT NULL,
    "first_name" VARCHAR(255),
    "last_name" VARCHAR(255),
    "email" VARCHAR(255),
    "phone" VARCHAR(50),
    "company_name" VARCHAR(255),
    "assigned_user_id" BIGINT,
    "bitrix_created_at" TIMESTAMP(6),
    "bitrix_updated_at" TIMESTAMP(6),
    "synced_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "raw_data" JSONB,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "contacts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "deals" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "bitrix_deal_id" BIGINT NOT NULL,
    "title" VARCHAR(500),
    "stage" VARCHAR(255),
    "status" VARCHAR(255),
    "amount" DECIMAL(15,2),
    "currency" VARCHAR(20),
    "contact_name" VARCHAR(255),
    "company_name" VARCHAR(255),
    "assigned_user_id" BIGINT,
    "source" VARCHAR(255),
    "category" VARCHAR(255),
    "opened" BOOLEAN DEFAULT true,
    "created_by" BIGINT,
    "modified_by" BIGINT,
    "bitrix_created_at" TIMESTAMP(6),
    "bitrix_updated_at" TIMESTAMP(6),
    "synced_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "raw_data" JSONB,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "deals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "leads" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "bitrix_lead_id" BIGINT NOT NULL,
    "title" VARCHAR(500),
    "name" VARCHAR(255),
    "email" VARCHAR(255),
    "phone" VARCHAR(50),
    "source" VARCHAR(255),
    "status" VARCHAR(255),
    "assigned_user_id" BIGINT,
    "amount" DECIMAL(15,2),
    "bitrix_created_at" TIMESTAMP(6),
    "bitrix_updated_at" TIMESTAMP(6),
    "synced_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "raw_data" JSONB,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "query_logs" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "user_id" UUID,
    "user_query" TEXT,
    "generated_query" TEXT,
    "response_summary" TEXT,
    "execution_time_ms" INTEGER,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "query_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "role_name" VARCHAR(100) NOT NULL,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sync_logs" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "module_name" VARCHAR(255),
    "records_fetched" INTEGER DEFAULT 0,
    "records_updated" INTEGER DEFAULT 0,
    "sync_started_at" TIMESTAMP(6),
    "sync_completed_at" TIMESTAMP(6),
    "sync_status" VARCHAR(100),
    "error_message" TEXT,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sync_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tasks" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "bitrix_task_id" BIGINT NOT NULL,
    "title" VARCHAR(500),
    "description" TEXT,
    "status" VARCHAR(100),
    "priority" VARCHAR(100),
    "responsible_user_id" BIGINT,
    "creator_user_id" BIGINT,
    "deadline" TIMESTAMP(6),
    "bitrix_created_at" TIMESTAMP(6),
    "bitrix_updated_at" TIMESTAMP(6),
    "synced_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "raw_data" JSONB,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenants" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "company_name" VARCHAR(255) NOT NULL,
    "company_slug" VARCHAR(255) NOT NULL,
    "bitrix_webhook_url" TEXT NOT NULL,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tenants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "tenant_id" UUID,
    "role_id" UUID,
    "bitrix_user_id" BIGINT,
    "full_name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" TEXT NOT NULL,
    "phone" VARCHAR(50),
    "profile_image" TEXT,
    "department" VARCHAR(255),
    "designation" VARCHAR(255),
    "is_active" BOOLEAN DEFAULT true,
    "last_login" TIMESTAMP(6),
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "activities_bitrix_activity_id_key" ON "activities"("bitrix_activity_id");

-- CreateIndex
CREATE INDEX "idx_activities_tenant" ON "activities"("tenant_id");

-- CreateIndex
CREATE INDEX "idx_chat_messages_session" ON "chat_messages"("session_id");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_bitrix_contact_id_key" ON "contacts"("bitrix_contact_id");

-- CreateIndex
CREATE INDEX "idx_contacts_tenant" ON "contacts"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "deals_bitrix_deal_id_key" ON "deals"("bitrix_deal_id");

-- CreateIndex
CREATE INDEX "idx_deals_status" ON "deals"("status");

-- CreateIndex
CREATE INDEX "idx_deals_tenant" ON "deals"("tenant_id");

-- CreateIndex
CREATE INDEX "idx_deals_updated" ON "deals"("bitrix_updated_at");

-- CreateIndex
CREATE UNIQUE INDEX "leads_bitrix_lead_id_key" ON "leads"("bitrix_lead_id");

-- CreateIndex
CREATE INDEX "idx_leads_tenant" ON "leads"("tenant_id");

-- CreateIndex
CREATE INDEX "idx_leads_updated" ON "leads"("bitrix_updated_at");

-- CreateIndex
CREATE INDEX "idx_query_logs_user" ON "query_logs"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "roles_role_name_key" ON "roles"("role_name");

-- CreateIndex
CREATE INDEX "idx_sync_logs_tenant" ON "sync_logs"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_bitrix_task_id_key" ON "tasks"("bitrix_task_id");

-- CreateIndex
CREATE INDEX "idx_tasks_tenant" ON "tasks"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "tenants_company_slug_key" ON "tenants"("company_slug");

-- CreateIndex
CREATE UNIQUE INDEX "unique_bitrix_user_id" ON "users"("bitrix_user_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "activities" ADD CONSTRAINT "activities_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ai_context_memory" ADD CONSTRAINT "ai_context_memory_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "chat_sessions"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ai_context_memory" ADD CONSTRAINT "ai_context_memory_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ai_context_memory" ADD CONSTRAINT "ai_context_memory_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "chat_sessions"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "chat_sessions" ADD CONSTRAINT "chat_sessions_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "chat_sessions" ADD CONSTRAINT "chat_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_assigned_user_id_fkey" FOREIGN KEY ("assigned_user_id") REFERENCES "users"("bitrix_user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "deals" ADD CONSTRAINT "deals_assigned_user_id_fkey" FOREIGN KEY ("assigned_user_id") REFERENCES "users"("bitrix_user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "deals" ADD CONSTRAINT "deals_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_assigned_user_id_fkey" FOREIGN KEY ("assigned_user_id") REFERENCES "users"("bitrix_user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "query_logs" ADD CONSTRAINT "query_logs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "query_logs" ADD CONSTRAINT "query_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sync_logs" ADD CONSTRAINT "sync_logs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_responsible_user_id_fkey" FOREIGN KEY ("responsible_user_id") REFERENCES "users"("bitrix_user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_creator_user_id_fkey" FOREIGN KEY ("creator_user_id") REFERENCES "users"("bitrix_user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
