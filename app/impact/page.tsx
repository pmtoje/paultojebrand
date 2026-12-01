import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { Photo, hasPhotos } from "@/components/Photo";
import { ArrowLink, Masthead } from "@/components/ui";
import { AgencyDiagram } from "@/components/visuals/AgencyDiagram";
import { NigeriaMap } from "@/components/visuals/NigeriaMap";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Impact",
  description: "Financial inclusion, community work and institutional trust: documented stories from Paul Toje's work in agency banking, rural Jigawa State and cooperative finance.",
  path: "/impact",
});

function Dispatch({ dateline, title, children, aside, flip = false, id }: { dateline: string; title: string; children: React.ReactNode; aside?: React.ReactNode; flip?: boolean; id: string }) {
  return (
    <article aria-labelledby={id} className="grid gap-10 border-t border-rule py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
      <div className={`reveal lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
        <p className="label text-bronze-ink">{dateline}</p>
        <h2 id={id} className="headline mt-5 text-[clamp(2rem,1.5rem+2vw,3.25rem)]">
          {title}
        </h2>
        <div className="prose-plain mt-6 text-[1.0625rem] leading-[1.8] text-ink-soft">{children}</div>
      </div>
      {aside && <div className={`lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>{aside}</div>}
    </article>
  );
}

export default function ImpactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Impact", path: "/impact" }])} />
      <Masthead label="Impact" title={<>Opportunity should <em>travel further.</em></>}>
        Documentary notes on work that tries to close the distance between people and the services, institutions and opportunities meant for them. Only what can be verified is told here.
      </Masthead>

      <div className="wrap">
        <Dispatch
          id="agency"
          dateline="Financial inclusion · Nigeria · from November 2017"
          title="Banking beyond the branch"
          aside={
            <div className="inverse px-6 py-12 sm:px-10">
              <AgencyDiagram />
            </div>
          }
        >
          <p>Many Nigerians live and work far from a bank branch. Agency banking lets a licensed bank serve them through local businesses acting as its agents.</p>
          <p>From November 2017, Paul worked on developing such a network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc. It was employer work, delivered by a wider team. Regions, numbers and his exact responsibilities will be published once confirmed.</p>
          <p>
            <ArrowLink href="/work/agency-banking-network-development">Case study</ArrowLink>
          </p>
        </Dispatch>

        <Dispatch
          id="mangu"
          flip
          dateline="Community · Mangu LGA, Plateau State · September – October 2023"
          title="Mission to Mangu"
          aside={
            <div className="space-y-6">
              <Photo id="mangu-relief-gathering" aspect="4 / 3" sizes="(min-width: 1024px) 50vw, 100vw" plate="Pl. 01" zoom />
              <div className="inverse flex flex-col justify-between gap-10 p-8 sm:p-12">
              <blockquote>
                <p className="statement text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] italic">
                  “Together, we can make this initiative a success and bring warmth and hope to the people one community at a time.”
                </p>
                <footer className="caption mt-6">Paul Toje, appeal letter, 14 September 2023</footer>
              </blockquote>
              </div>
            </div>
          }
        >
          <p>Earlier in 2023, a crisis in Mangu Local Government Area left many families displaced. Paul organised and led a donation drive for them, inviting people to declutter and donate clothes, contribute money, volunteer their time and spread the word.</p>
          <p>Donations were collected in Lagos, Abuja, Bauchi, Jos and Kaduna between 15 September and 20 October 2023. Paul and his team then took the relief materials (clothing, drinking water, soap, rice and other essentials) to an IDP camp in Mangu. The community&apos;s leaders asked that the visit be shared, so more help can reach them.</p>
          <p>It built on an earlier drive. After visiting an IDP camp in Maiduguri, Paul started a decluttering and donation drive with friends that reached a community in Bassa LGA, Plateau State, in December 2021.</p>
          <p>
            <ArrowLink href="/work/mission-to-mangu">The full story</ArrowLink>
          </p>
        </Dispatch>

        <Dispatch
          id="bordo"
          dateline="Community · Bordo Village, Jigawa State · August 2021"
          title="A rural project in the far north"
          aside={
            <div className="bg-paper p-6 text-forest sm:p-10">
              <NigeriaMap highlight={["jigawa"]} label="Map of Nigeria marking Jigawa State" className="w-full" />
            </div>
          }
        >
          <p>In August 2021 Paul took part in a rural transformation project in Bordo Village, carried out in conjunction with HelpMum, a Nigerian social enterprise working on maternal and child health.</p>
          <p>HelpMum&apos;s wider work and achievements are its own. What Paul did on the project will be described once he confirms it.</p>
          <p>
            <ArrowLink href="/work/bordo-village-rural-transformation">The project</ArrowLink>
          </p>
        </Dispatch>

        {hasPhotos(["paul-community-engagement"]) && (
          <Dispatch
            id="school"
          flip
            dateline="Community engagement · January 2020 (to be confirmed)"
            title="In the classroom"
            aside={<Photo id="paul-community-engagement" aspect="3 / 2" sizes="(min-width: 1024px) 50vw, 100vw" plate="Pl. 02" zoom />}
          >
            <p>A school engagement. The school, the programme and Paul&apos;s part in it will be named only once confirmed, and the photograph will publish only with the consent the people in it are owed.</p>
            <PendingBadge approval="pending" />
          </Dispatch>
        )}

        {hasPhotos(["paul-stakeholder-engagement"]) && (
          <Dispatch
            id="stakeholders"
            flip
            dateline="Stakeholder engagement · March 2021 (to be confirmed)"
            title="Working with institutions"
            aside={<Photo id="paul-stakeholder-engagement" aspect="4 / 3" sizes="(min-width: 1024px) 50vw, 100vw" plate="Pl. 03" zoom />}
          >
            <p>An institutional visit. The institution, the participants and the purpose of the meeting are not named here until they are verified.</p>
            <PendingBadge approval="pending" />
          </Dispatch>
        )}

        <Dispatch id="trust" dateline="Institutions · Lagos · 2026" title="Rules that members can check">
          <p>Trust in a member institution depends on rules applied the same way every time. The GOSA cooperative system turns a cooperative&apos;s policy manual into software with approvals, an append-only ledger and a tamper-evident audit trail. It is in staging and user acceptance testing, and is not yet handling members&apos; real money.</p>
          <p>
            <ArrowLink href="/work/gosa-cooperative-operating-system">Case study</ArrowLink>
          </p>
        </Dispatch>
      </div>
    </>
  );
}
