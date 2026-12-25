import { createRegistry } from "@/core/registry";

import { authModule } from "./auth/module";
import { organizationsModule } from "./organizations/module";
import { customersModule } from "./customers/module";
import { invoicesModule } from "./invoices/module";
import { schedulesModule } from "./schedules/module";
import { messagesModule } from "./messages/module";
import { remindersModule } from "./reminders/module";
import { promisesModule } from "./promises/module";
import { reportsModule } from "./reports/module";
import { importsModule } from "./imports/module";
import { billingModule } from "./billing/module";

/** Every module is listed here. Order matters: dependencies come first. */
export const registry = createRegistry([
  authModule,
  organizationsModule,
  customersModule,
  invoicesModule,
  schedulesModule,
  messagesModule,
  remindersModule,
  promisesModule,
  reportsModule,
  importsModule,
  billingModule,
]);
