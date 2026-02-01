import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import { siteConfig } from "@/data/siteContent";

const Privatlivspolitik = () => {
    return (
        <Layout>
            <PageHero
                badge="Juridisk"
                title="Privatlivspolitik"
                subtitle="Her kan du læse om hvordan vi behandler dine personoplysninger."
            />

            <section className="section-padding bg-background">
                <div className="container-custom max-w-4xl">
                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        <h3>1. Dataansvarlig</h3>
                        <p>
                            {siteConfig.name} er dataansvarlig for behandlingen af de personoplysninger, som vi har modtaget om dig. Du finder vores kontaktoplysninger nedenfor.
                        </p>
                        <p>
                            <strong>{siteConfig.name}</strong><br />
                            {siteConfig.address.street}<br />
                            {siteConfig.address.city}<br />
                            CVR-nr.: {siteConfig.cvr}<br />
                            Telefon: {siteConfig.phone}<br />
                            Mail: {siteConfig.email}
                        </p>

                        <h3>2. Formålene med og retsgrundlaget for behandlingen af dine personoplysninger</h3>
                        <p>Vi behandler dine personoplysninger til følgende formål:</p>
                        <ul>
                            <li>For at kunne besvare dine henvendelser via vores kontaktformular.</li>
                            <li>For at kunne udarbejde og fremsende tilbud, du har anmodet om.</li>
                            <li>For at kunne opfylde en aftale, vi har indgået med dig.</li>
                        </ul>
                        <p>Retsgrundlaget for vores behandling af dine personoplysninger er:</p>
                        <ul>
                            <li>Databeskyttelsesforordningens artikel 6, stk. 1, litra b (nødvendig for opfyldelse af kontrakt).</li>
                            <li>Databeskyttelsesforordningens artikel 6, stk. 1, litra f (legitim interesse i at besvare henvendelser).</li>
                        </ul>

                        <h3>3. Kategorier af personoplysninger</h3>
                        <p>Vi behandler følgende kategorier af personoplysninger om dig:</p>
                        <ul>
                            <li>Almindelige personoplysninger: Navn, adresse, e-mail, telefonnummer.</li>
                        </ul>

                        <h3>4. Modtagere eller kategorier af modtagere</h3>
                        <p>
                            Vi videregiver eller overlader dine personoplysninger til følgende modtagere:
                        </p>
                        <ul>
                            <li>Vores databehandlere (fx IT-systemer og hosting-udbydere), som hjælper os med drift af virksomheden.</li>
                        </ul>

                        <h3>5. Opbevaring af dine personoplysninger</h3>
                        <p>
                            Vi opbevarer dine personoplysninger, så længe det er nødvendigt for at opfylde de formål, der er nævnt ovenfor, eller så længe det er påkrævet i henhold til lovgivning (fx bogføringsloven).
                        </p>

                        <h3>6. Dine rettigheder</h3>
                        <p>
                            Du har efter databeskyttelsesforordningen en række rettigheder i forhold til vores behandling af oplysninger om dig. Hvis du vil gøre brug af dine rettigheder, skal du kontakte os.
                        </p>
                        <ul>
                            <li><strong>Ret til at se oplysninger (indsigtsret):</strong> Du har ret til at få indsigt i de oplysninger, som vi behandler om dig.</li>
                            <li><strong>Ret til berigtigelse (rettelse):</strong> Du har ret til at få urigtige oplysninger om dig selv rettet.</li>
                            <li><strong>Ret til sletning:</strong> I særlige tilfælde har du ret til at få slettet oplysninger om dig, inden tidspunktet for vores almindelige generelle sletning indtræffer.</li>
                            <li><strong>Ret til begrænsning af behandling:</strong> Du har visse tilfælde ret til at få behandlingen af dine personoplysninger begrænset.</li>
                            <li><strong>Ret til indsigelse:</strong> Du har i visse tilfælde ret til at gøre indsigelse mod vores eller lovlige behandling af dine personoplysninger.</li>
                        </ul>
                        <p>
                            Du kan læse mere om dine rettigheder i Datatilsynets vejledning om de registreredes rettigheder, som du finder på <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer">www.datatilsynet.dk</a>.
                        </p>

                        <h3>7. Klage til Datatilsynet</h3>
                        <p>
                            Du har ret til at indgive en klage til Datatilsynet, hvis du er utilfreds med den måde, vi behandler dine personoplysninger på. Du finder Datatilsynets kontaktoplysninger på <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer">www.datatilsynet.dk</a>.
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Privatlivspolitik;
