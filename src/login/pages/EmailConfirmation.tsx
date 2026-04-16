import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function EmailConfirmation(props: PageProps<Extract<KcContext, { pageId: "email-confirmation.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { msg } = i18n;

    const { magicLinkContinuation } = kcContext;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayInfo={false}
            displayMessage={false}
            displayRequiredFields={false}
            headerNode={<></>}
        >
            {magicLinkContinuation.sameBrowser && (
                <div className="flex flex-col gap-3">
                    <div className="text-sm text-foreground">{msg("magicLinkSuccessfulLogin")}</div>
                    <a
                        href={magicLinkContinuation.url}
                        id="mode-barcode"
                        className="text-primary text-sm font-medium underline-offset-4 hover:underline"
                    >
                        {msg("loginPage")}
                    </a>
                </div>
            )}
        </Template>
    );
}
