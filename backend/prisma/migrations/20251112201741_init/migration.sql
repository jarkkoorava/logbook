-- CreateTable
CREATE TABLE "user" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role_id" INTEGER NOT NULL,
    "license_number" TEXT,
    "country" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_role" (
    "id" SERIAL NOT NULL,
    "type" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "location" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "airfield" BOOLEAN NOT NULL,
    "ICAO" TEXT,
    "coordinates" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aircraft_category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "aircraft_category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aircraft" (
    "id" SERIAL NOT NULL,
    "nickname" TEXT,
    "manufacturer" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "category_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aircraft_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aircraft_registration" (
    "id" SERIAL NOT NULL,
    "aircraft_id" INTEGER NOT NULL,
    "registration" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aircraft_registration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aircraft_engine" (
    "id" SERIAL NOT NULL,
    "number" INTEGER NOT NULL,
    "manufacturer" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aircraft_engine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aircraft_engine_history" (
    "id" SERIAL NOT NULL,
    "aircraft_id" INTEGER NOT NULL,
    "engine_id" INTEGER,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aircraft_engine_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "equipment" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "make" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "equipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "skydive" (
    "id" SERIAL NOT NULL,
    "jump_number" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "location_id" INTEGER NOT NULL,
    "aircraft_registration_id" INTEGER NOT NULL,
    "equipment_id" INTEGER NOT NULL,
    "altitude" INTEGER NOT NULL,
    "freefall" INTEGER NOT NULL,
    "deployment_altitude" INTEGER,
    "formation_size" INTEGER NOT NULL,
    "comment" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "skydive_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "nickname" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "student_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "curriculum_phase" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "curriculum_phase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student_exercise" (
    "id" SERIAL NOT NULL,
    "exercise_number" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "phase_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "student_exercise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student_drop" (
    "id" SERIAL NOT NULL,
    "skydive_id" INTEGER NOT NULL,
    "student_id" INTEGER NOT NULL,
    "exercise_id" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "static_line" BOOLEAN NOT NULL,
    "free_fall" BOOLEAN NOT NULL,
    "pass" BOOLEAN NOT NULL,
    "exercise_comment" TEXT,
    "own_comment" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "student_drop_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "location_ICAO_key" ON "location"("ICAO");

-- CreateIndex
CREATE UNIQUE INDEX "aircraft_category_name_key" ON "aircraft_category"("name");

-- CreateIndex
CREATE UNIQUE INDEX "aircraft_registration_aircraft_id_registration_key" ON "aircraft_registration"("aircraft_id", "registration");

-- CreateIndex
CREATE INDEX "skydive_user_id_date_idx" ON "skydive"("user_id", "date");

-- CreateIndex
CREATE UNIQUE INDEX "skydive_user_id_jump_number_key" ON "skydive"("user_id", "jump_number");

-- CreateIndex
CREATE INDEX "student_drop_student_id_idx" ON "student_drop"("student_id");

-- CreateIndex
CREATE INDEX "student_drop_exercise_id_idx" ON "student_drop"("exercise_id");

-- CreateIndex
CREATE INDEX "student_drop_skydive_id_idx" ON "student_drop"("skydive_id");

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "user_role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aircraft" ADD CONSTRAINT "aircraft_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "aircraft_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aircraft_registration" ADD CONSTRAINT "aircraft_registration_aircraft_id_fkey" FOREIGN KEY ("aircraft_id") REFERENCES "aircraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aircraft_engine_history" ADD CONSTRAINT "aircraft_engine_history_aircraft_id_fkey" FOREIGN KEY ("aircraft_id") REFERENCES "aircraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aircraft_engine_history" ADD CONSTRAINT "aircraft_engine_history_engine_id_fkey" FOREIGN KEY ("engine_id") REFERENCES "aircraft_engine"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skydive" ADD CONSTRAINT "skydive_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skydive" ADD CONSTRAINT "skydive_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skydive" ADD CONSTRAINT "skydive_aircraft_registration_id_fkey" FOREIGN KEY ("aircraft_registration_id") REFERENCES "aircraft_registration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skydive" ADD CONSTRAINT "skydive_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student_exercise" ADD CONSTRAINT "student_exercise_phase_id_fkey" FOREIGN KEY ("phase_id") REFERENCES "curriculum_phase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student_drop" ADD CONSTRAINT "student_drop_skydive_id_fkey" FOREIGN KEY ("skydive_id") REFERENCES "skydive"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student_drop" ADD CONSTRAINT "student_drop_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student_drop" ADD CONSTRAINT "student_drop_exercise_id_fkey" FOREIGN KEY ("exercise_id") REFERENCES "student_exercise"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
