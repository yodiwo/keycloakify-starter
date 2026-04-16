import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

const inputCls =
    "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm tracking-widest transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

const labelCls = "text-sm font-medium text-foreground";

const errorCls = "text-xs text-destructive mt-1 block";

const buttonPrimaryCls =
    "inline-flex flex-1 shrink-0 items-center justify-center rounded-md h-9 px-3 text-sm font-medium bg-primary text-primary-foreground transition-all cursor-pointer hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

const buttonOutlineCls =
    "inline-flex flex-1 shrink-0 items-center justify-center rounded-md h-9 px-3 text-sm font-medium border border-border bg-background text-foreground transition-all cursor-pointer hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export default function OtpForm(props: PageProps<Extract<KcContext, { pageId: "otp-form.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { msg, msgStr } = i18n;

    const { auth, url, messagesPerField } = kcContext;

    const otpError = messagesPerField.existsError("totp");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayInfo={true}
            headerNode={
                <div className="flex items-center justify-between gap-2 text-sm">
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
            <p className="text-sm text-muted-foreground">Enter access code</p>
            <form
                id="kc-otp-login-form"
                className="flex flex-col gap-4"
                action={url.loginAction}
                method="post"
            >
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="otp" className={labelCls}>
                        {msg("loginOtpOneTime")}
                    </label>
                    <input
                        id="otp"
                        name="otp"
                        autoComplete="off"
                        type="text"
                        className={inputCls}
                        autoFocus
                        aria-invalid={otpError ? "true" : undefined}
                    />
                    {otpError && (
                        <span
                            id="input-error-otp-code"
                            className={errorCls}
                            aria-live="polite"
                            dangerouslySetInnerHTML={{ __html: messagesPerField.get("totp") }}
                        />
                    )}
                </div>

                <div id="kc-form-buttons" className="flex gap-2">
                    <input
                        className={buttonPrimaryCls}
                        name="submit"
                        id="kc-submit"
                        type="submit"
                        value={msgStr("doSubmit")}
                    />
                    <input
                        className={buttonOutlineCls}
                        name="resend"
                        id="kc-resend"
                        type="submit"
                        value={msgStr("doResend")}
                    />
                </div>
            </form>
        </Template>
    );
}
