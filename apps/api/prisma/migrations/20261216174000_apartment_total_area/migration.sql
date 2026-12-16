ALTER TABLE "apartment" ADD COLUMN "totalArea" DECIMAL(7,2);

ALTER TABLE "apartment" ADD CONSTRAINT "apartment_total_area_positive"
  CHECK ("totalArea" IS NULL OR "totalArea" > 0);
