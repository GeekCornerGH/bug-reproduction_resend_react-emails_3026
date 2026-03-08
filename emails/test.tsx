import {
    Body,
    Head,
    Html,
    Tailwind,
} from "@react-email/components";

export default async function TestEmail() {
    return (
        <Html lang="en">
            <Head>
                <meta name="color-scheme" content="light dark" />
                <meta name="supported-color-schemes" content="light dark" />
            </Head>
            <Tailwind>
                <Body className="bg-white dark:bg-black">
                    <span>
                        Any <code>dark:</code> class is enough to crash the dev server
                    </span>
                </Body>
            </Tailwind>
        </Html>
    );
}
