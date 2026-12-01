import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import PageHeader from "@/components/sections/PageHeader";
import RoleCard from "@/components/sections/RoleCard";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { applyHref, applySubject, careersPage, roles } from "@/content/careers";
import { filled } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(careersPage.meta);

const Careers = () => {
  const openRoles = filled(roles);
  const steps = filled(careersPage.applySteps);

  return (
    <>
      <PageHeader
        intro={careersPage.heading}
        breadcrumbs={careersPage.breadcrumbs}
      />

      <Section id="why-join" labelledBy="why-join-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <DetailList
            id="why-join-title"
            as="h2"
            title={careersPage.whyJoinIntro.title}
            items={careersPage.whyJoin}
            headingClassName="text-2xl font-bold tracking-tight"
          />
          <DetailList
            id="requirements-title"
            as="h2"
            title={careersPage.requirementsIntro.title}
            items={careersPage.requirements}
            headingClassName="text-2xl font-bold tracking-tight"
          />
        </div>
      </Section>

      {openRoles.length > 0 && (
        <Section id="roles" labelledBy="roles-title" tone="surface">
          <SectionHeader id="roles-title" intro={careersPage.rolesIntro} />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {openRoles.map((role) => (
              <RoleCard
                key={role.title}
                role={role}
                labels={careersPage.roleLabels}
                applyHref={applyHref(role.title)}
              />
            ))}
          </ul>
        </Section>
      )}

      <Section id="apply" labelledBy="apply-title" size="narrow">
        <SectionHeader id="apply-title" intro={careersPage.applyIntro} />

        <Card tone="surface" className="mt-10">
          {steps.length > 0 && (
            <ol className="flex flex-col gap-4">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-1 leading-relaxed text-navy/80">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          )}

          <div className="mt-6 rounded-lg border border-navy/10 bg-white p-4">
            <p className="text-xs font-semibold tracking-wide text-navy/70 uppercase">
              {careersPage.applySubjectLabel}
            </p>
            <p className="mt-1 font-mono text-sm break-words text-navy">
              {applySubject()}
            </p>
          </div>

          <Button href={applyHref()} className="mt-6 w-full sm:w-auto">
            <Icon name="Mail" className="size-4" />
            {careersPage.applyLabel}
          </Button>
        </Card>
      </Section>
    </>
  );
};

export default Careers;
