import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { useEffect } from "react";

const RELOAD_DELAY = 5000;

const reloadPage = () => {
    window.location.reload();
};

export default function ViewEmailContinuation(props: PageProps<Extract<KcContext, { pageId: "view-email-continuation.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { msg, msgStr } = i18n;

    const { url, auth } = kcContext;

    useEffect(() => {
        const timeoutId = setTimeout(reloadPage, RELOAD_DELAY);
        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayInfo={false}
            displayRequiredFields={false}
            displayMessage={false}
            headerNode={
                <div className="flex items-center justify-center gap-2 text-sm">
                    <label id="kc-attempted-username" className="font-medium">
                        {auth.attemptedUsername}
                    </label>
                    <a
                        id="reset-login"
                        href={url.loginRestartFlowUrl}
                        aria-label={msgStr("restartLoginTooltip")}
                        className="text-primary text-xs font-medium underline-offset-4 hover:underline"
                    >
                        {msg("restartLoginTooltip")}
                    </a>
                </div>
            }
        >
            <p className="text-sm text-foreground">{msg("magicLinkContinuationConfirmation")}</p>
        </Template>
    );
}
