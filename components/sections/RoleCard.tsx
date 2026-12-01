import DetailList from "@/components/sections/DetailList";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { toSlug } from "@/lib/utils";
import type { Role, RoleLabels } from "@/types/content";

type RoleCardProps = {
  role: Role;
  labels: RoleLabels;
  /** mailto: link with this role's subject line filled in. */
  applyHref: string;
};

const RoleCard = ({ role, labels, applyHref }: RoleCardProps) => {
  const slug = toSlug(role.title);
  const titleId = `role-${slug}`;

  return (
    <Card as="li" className="flex flex-col">
      <article aria-labelledby={titleId} className="flex flex-1 flex-col">
        <h3 id={titleId} className="text-xl font-semibold text-navy">
          {role.title}
        </h3>
        <p className="mt-3 leading-relaxed text-navy/75">{role.summary}</p>

        <DetailList
          id={`${titleId}-responsibilities`}
          as="h4"
          title={labels.responsibilities}
          items={role.responsibilities}
          className="mt-6 border-t border-navy/10 pt-6"
          headingClassName="text-base"
        />

        <div className="mt-auto pt-8">
          <Button href={applyHref} variant="secondary" className="w-full">
            <Icon name="Mail" className="size-4" />
            {labels.apply}
            <span className="sr-only">: {role.title}</span>
          </Button>
        </div>
      </article>
    </Card>
  );
};

export default RoleCard;
