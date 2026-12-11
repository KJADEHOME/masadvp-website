import { Page, PageHero } from "../../components";
import { pageHeroNewsImage, siteUrl } from "../../site-data";

const ARTICLE_PATH = "/news/before-frankfurt-compliance-file";
const ARTICLE_TITLE =
  "Before Frankfurt: the compliance file a January buyer will ask to see";
const ARTICLE_DATE = "2026-12-11";

export const metadata = {
  title: ARTICLE_TITLE,
  description:
    "Heimtextil, Maison&Objet, the January Furniture Show and Ambiente all open within four weeks of each other. Great Britain now accepts CE indefinitely, but EU buyers still ask for a GPSR responsible person, a model-specific test report and a Declaration of Conformity. What to have ready before the holiday shutdown.",
  alternates: {
    canonical: `${siteUrl}${ARTICLE_PATH}`
  },
  openGraph: {
    title: `${ARTICLE_TITLE} | MASA Insights`,
    description:
      "One test report can cover two markets. The responsible person, the declaration, the label language and the packaging registration cannot. A reverse calendar for January sourcing.",
    url: `${siteUrl}${ARTICLE_PATH}`,
    siteName: "MASA Development International",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/assets/news-before-frankfurt.jpg`,
        width: 1200,
        height: 800,
        alt: "January 2027 European trade fair calendar on a light background"
      }
    ]
  }
};

const faqs = [
  {
    q: "Do we need a separate UKCA certificate for Great Britain?",
    a: "No, not for most product lines. The Product Safety and Metrology etc. (Amendment) Regulations 2024 extended recognition of CE marking indefinitely in Great Britain, and the GOV.UK sector table lists both PPE and toys as UKCA or CE. UKCA is optional in GB. It is not recognised in the EU, the EEA or Northern Ireland, where CE remains mandatory."
  },
  {
    q: "Does a CE-marked product still need a GPSR responsible person?",
    a: "CE marking does not by itself take a product outside the General Product Safety Regulation. Sector rules take priority for the risks they cover, but Regulation (EU) 2023/988 still applies to general obligations, including the requirement under Article 16 that an economic operator established in the Union is responsible for the product. A toy, for example, sits under Directive 2009/48/EC as well."
  },
  {
    q: "Does one test report cover a whole product range?",
    a: "Only where the models genuinely share the same construction. For sunglasses under EN ISO 12312-1, a change of lens colour, filter category, polarisation or frame material can change the tests required. Ask for the report against the exact model number you intend to show, not against a similar line from the same factory."
  },
  {
    q: "How should Northern Ireland be treated?",
    a: "As an EU destination, not a GB one. Under the Windsor Framework, products placed on the Northern Ireland market require CE, or UKNI alongside CE. A shipment routed as a routine GB delivery is the most common way this goes wrong."
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: ARTICLE_TITLE,
  description:
    "A January 2027 European trade fair calendar and the compliance documents a UK or EU buyer will ask to see before placing an order, including CE and UKCA recognition, the GPSR responsible person and model-specific test reports.",
  datePublished: ARTICLE_DATE,
  dateModified: ARTICLE_DATE,
  author: {
    "@type": "Organization",
    name: "MASA Development International Limited"
  },
  publisher: {
    "@type": "Organization",
    name: "MASA Development International Limited",
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/assets/masa-logo.svg`
    }
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${siteUrl}${ARTICLE_PATH}`
  }
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a
    }
  }))
};

export default function BeforeFrankfurtComplianceArticlePage() {
  return (
    <Page active="News">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main>
        <PageHero
          title="News"
          breadcrumb="Home - News"
          image={pageHeroNewsImage}
          titleTag="p"
        />
        <section className="section">
          <div className="content-width article-layout">
            <article className="article-body">
              <p className="eyebrow">Sourcing Note - December 11, 2026</p>
              <h1>{ARTICLE_TITLE}</h1>
              <figure className="article-figure">
                <img
                  src="/assets/news-before-frankfurt.jpg"
                  alt="January 2027 European trade fair dates on a light background"
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <p>
                From today to the opening of Ambiente on 29 January there are
                roughly seven weeks. Two of them contain Christmas and New
                Year, when factories, testing laboratories and certification
                bodies in China are closed or running on skeleton staff. A
                sample that needs a test report before a buyer will look at it
                does not have seven weeks. It has closer to four working weeks.
              </p>
              <p>
                That is the practical reason to sort the compliance file now.
                The other reason is that the file is not the same for a buyer in
                Birmingham and a buyer in Frankfurt, even when the product and
                the test report are identical.
              </p>

              <h2>The January calendar, and which lines it pulls forward</h2>
              <p>
                Four trade fairs open inside a single month. None of them is a
                general consumer show; all are trade-only, and all of them pull
                samples and documentation forward into December.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Dates</th>
                    <th>Fair</th>
                    <th>Where</th>
                    <th>Lines it concerns</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>12&ndash;15 January</td>
                    <td>Heimtextil</td>
                    <td>Frankfurt</td>
                    <td>Home textile, blankets, nursery textiles</td>
                  </tr>
                  <tr>
                    <td>14&ndash;18 January</td>
                    <td>Maison&amp;Objet Premier</td>
                    <td>Paris</td>
                    <td>Home decor, gift, lifestyle ranges</td>
                  </tr>
                  <tr>
                    <td>24&ndash;27 January</td>
                    <td>January Furniture Show</td>
                    <td>NEC Birmingham</td>
                    <td>UK retail programmes, pet furniture</td>
                  </tr>
                  <tr>
                    <td>29 January&ndash;2 February</td>
                    <td>Ambiente / Christmasworld</td>
                    <td>Frankfurt</td>
                    <td>Tableware, glass, seasonal and gift</td>
                  </tr>
                </tbody>
              </table>
              <p>
                A supplier supporting both UK and EU buyers is therefore
                preparing for two regulatory regimes against one production
                schedule. The good news is that the testing does not double.
              </p>

              <h2>One test report, two markets, two different files</h2>
              <p>
                The most common misunderstanding in this conversation is that
                Great Britain now needs its own UKCA certificate. It does not,
                for most lines. The Product Safety and Metrology etc.
                (Amendment) Regulations 2024 extended recognition of CE marking
                indefinitely in Great Britain, and the current GOV.UK sector
                table lists both personal protective equipment and toys as
                <strong> UKCA or CE</strong>. A product assessed to the relevant
                EU harmonised standard can be placed on the GB market on that
                basis, with UKCA remaining an option rather than a requirement.
              </p>
              <p>
                The reverse is not true. UKCA is not recognised in the EU, the
                EEA or Northern Ireland, where CE remains mandatory. Northern
                Ireland follows the Windsor Framework and requires CE, or UKNI
                alongside CE. So a single CE test report can serve both
                markets &mdash; but the paperwork around it cannot.
              </p>
              <p>
                On the EU side, the General Product Safety Regulation
                (Regulation (EU) 2023/988) has applied since 13 December 2024
                with no transitional period. Article 16 requires an economic
                operator established in the Union to be responsible for each
                product placed on the market, and that operator&rsquo;s name and
                contact details must appear with the product, its packaging or
                the accompanying documents. Article 9 requires the technical
                documentation to be kept available to market surveillance
                authorities for ten years. CE marking does not by itself remove
                those obligations.
              </p>
              <p>
                Put plainly: the test report is shared. The responsible person,
                the declaration, the language on the label and the packaging
                registration are decided market by market.
              </p>

              <h2>What a buyer will actually ask to see</h2>
              <p>
                European retail and supermarket sourcing teams tend to ask for
                documents, not assurances. These are the seven items worth
                having in one folder before a January meeting.
              </p>
              <ul>
                <li>
                  <strong>The Declaration of Conformity.</strong> GOV.UK lists
                  what it should carry: the manufacturer&rsquo;s name and full
                  business address, model or type identification, a statement
                  taking responsibility for compliance, the legislation and
                  designated standards referenced, and the name, signature and
                  date of the person authorised to sign.
                </li>
                <li>
                  <strong>A test report against the exact model.</strong> For
                  general-use sunglasses this means PPE Regulation (EU)
                  2016/425, Category I, against EN ISO 12312-1:2022. For toys,
                  Directive 2009/48/EC and the EN 71 series. For plastics,
                  coatings and textiles, REACH (EC) 1907/2006. A report for a
                  sibling model is not the same document.
                </li>
                <li>
                  <strong>The EU responsible person under GPSR.</strong> Name,
                  postal address and electronic address, and evidence that the
                  details appear on the product or packaging as required.
                </li>
                <li>
                  <strong>The technical file.</strong> Risk assessment, design
                  documents and test reports, held for ten years and producible
                  on request.
                </li>
                <li>
                  <strong>Instructions and warnings in the right language.</strong>{" "}
                  GOV.UK requires instructions to be clear, legible and in
                  easily understandable English; GPSR requires safety
                  information in a language consumers in the destination member
                  state can understand.
                </li>
                <li>
                  <strong>Traceability markings.</strong> Model, batch or serial
                  identification, manufacturer and importer details, and the
                  conformity marking in its correct form and size.
                </li>
                <li>
                  <strong>Factory audit records.</strong> BSCI, Sedex, ICTI,
                  GSV or COC as the programme requires &mdash; verified at the
                  issuing body rather than accepted as a scanned certificate.
                  The mechanics of that check are set out in{" "}
                  <a href="/news/china-supplier-verification">
                    How to Verify a Chinese Supplier Before You Place an Order
                  </a>
                  .
                </li>
              </ul>
              <p>
                Packaging registration is a separate national question. Confirm
                it for the destination country with the buyer rather than
                assuming an EU-wide registration covers it.
              </p>

              <h2>A reverse calendar that survives the shutdown</h2>
              <ol>
                <li>
                  <strong>Now, before mid-December.</strong> Assign every SKU to
                  its destination: GB, EU, or Northern Ireland. Confirm that
                  the test report covers the exact model, lens category or
                  material being shown. Anything needing a new test goes to the
                  laboratory this week.
                </li>
                <li>
                  <strong>Before the holiday closure.</strong> Send the DoC,
                  the responsible person details, the label artwork and the
                  packaging artwork to the buyer for review. Corrections after
                  the break are corrections against a fair date, not against a
                  supplier&rsquo;s schedule.
                </li>
                <li>
                  <strong>First week of January.</strong> Samples and document
                  sets should already be in Europe. Heimtextil opens on 12
                  January; a sample dispatched in January is a sample for the
                  next fair, not this one.
                </li>
                <li>
                  <strong>At each fair.</strong> Carry one complete file in
                  print and one in electronic form, and ask the buyer which
                  national packaging or labelling requirements their programme
                  adds.
                </li>
              </ol>

              <h2>What to send a buyer before the fair</h2>
              <p>
                A short email with the model list, the destination market for
                each line, the DoC, the test report reference, the EU
                responsible person details and the label artwork does more than
                a long capability deck. It lets the buyer&rsquo;s compliance
                team clear the line before the meeting, so the meeting is about
                the order rather than about documents still being chased.
              </p>
              <p>
                The January fairs reward availability. A lower price or a
                better sample cannot compensate for a file that arrives after
                the buyer has closed the range.
              </p>

              <h2>FAQ: UK and EU compliance for January sourcing</h2>
              {faqs.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}

              <h2>Sources</h2>
              <ul>
                <li>
                  <a href="https://www.gov.uk/ukca">
                    GOV.UK &mdash; Placing UKCA or CE marked products on the
                    market in Great Britain
                  </a>
                </li>
                <li>
                  <a href="https://www.gov.uk/government/publications/product-regulations-by-sector-and-current-approaches-to-product-marking-ukca-and-ce-regimes/product-regulations-by-sector-and-current-approaches-to-product-marking-ukca-and-ce-regimes">
                    GOV.UK &mdash; Product regulations by sector: UKCA and CE
                    regimes
                  </a>
                </li>
                <li>
                  <a href="https://eur-lex.europa.eu/eli/reg/2023/988/oj">
                    EUR-Lex &mdash; Regulation (EU) 2023/988 on general product
                    safety
                  </a>
                </li>
                <li>
                  <a href="https://ambiente.messefrankfurt.com/frankfurt/en/press/press-releases/ambiente/trends-27.html">
                    Messe Frankfurt &mdash; Ambiente 2027 dates
                  </a>
                </li>
              </ul>

              <h2>Where this sits in a sourcing programme</h2>
              <p>
                Fair dates move and regulations are revised, but the discipline
                does not change: material grade, compliance testing against the
                exact model, packing and carton configuration are verified at
                the factory before the sample leaves. Which market the
                container is bound for changes the documents that travel with
                it, not the work done at the bench.
              </p>
              <p>
                MASA Development International was established in the UK in
                2008, with a Shanghai liaison office from 2010 and a Yiwu
                branch from 2022, and works with a supplier base audited to
                ICTI, GSV, BSCI, COC and Sedex standards across{" "}
                <a href="/products">sunglasses, toys, home textile, seasonal
                and lifestyle lines</a>. If you want to work through which of
                the documents above apply to a line you are planning for
                January, <a href="/contact">send us the details</a> and we will
                map them against the destination market.
              </p>
            </article>
          </div>
        </section>
      </main>
    </Page>
  );
}
