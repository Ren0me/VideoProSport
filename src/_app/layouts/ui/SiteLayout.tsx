import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";
import { SwitchersProviders } from "@widgets/switchers-providers";
import { Breadcrumbs } from "@widgets/breadcrumbs";
import { SiteFooter } from "./SiteFooter";
import styles from "./SiteLayout.module.scss";

export const SiteLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header>
      <SwitchersProviders />
    </Header>
    <Breadcrumbs />
    <main className={styles.main}>{children}</main>
    <SiteFooter>
      <Footer />
    </SiteFooter>
    <div className={styles.mobileDockSpacer} aria-hidden="true" />
  </>
);
