/**
 * Username-only login page (login-username.ftl) — used by magic-link and other
 * passwordless authentication flows.
 * Styled to match Login.tsx (Tailwind v4 + shared-styles tokens).
 */
import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { useScript } from "keycloakify/login/pages/LoginUsername.useScript";
import { SocialProviderIcon } from "../SocialProviderIcon";

const inputCls =
    "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

const labelCls = "text-sm font-medium text-foreground";

const errorCls = "text-xs text-destructive mt-1 block";

const buttonPrimaryCls =
    "inline-flex w-full shrink-0 items-center justify-center rounded-md h-9 px-3 text-sm font-medium bg-primary text-primary-foreground transition-all cursor-pointer hover:bg-primary/80 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

const buttonOutlineCls =
    "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md h-9 px-3 text-sm font-medium border border-border bg-background text-foreground transition-all cursor-pointer hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

const linkCls =
    "text-primary text-sm font-medium underline-offset-4 hover:underline";

export default function LoginUsername(
    props: PageProps<Extract<KcContext, { pageId: "login-username.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const {
        social,
        realm,
        url,
        usernameHidden,
        login,
        registrationDisabled,
        messagesPerField,
        enableWebAuthnConditionalUI,
        authenticators
    } = kcContext;

    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({
        webAuthnButtonId,
        kcContext,
        i18n
    });

    const usernameError = messagesPerField.existsError("username");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!usernameError}
            headerNode={msg("doLogIn")}
            displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <div id="kc-registration-container">
                    <div id="kc-registration" className="text-sm text-muted-foreground">
                        <span>
                            {msg("noAccount")}{" "}
                            <a tabIndex={6} href={url.registrationUrl} className={linkCls}>
                                {msg("doRegister")}
                            </a>
                        </span>
                    </div>
                </div>
            }
            socialProvidersNode={
                <>
                    {realm.password &&
                        social?.providers !== undefined &&
                        social.providers.length !== 0 && (
                            <div id="kc-social-providers" className="flex flex-col gap-3">
                                <div className="flex items-center gap-3">
                                    <hr className="flex-1 border-border" />
                                    <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                        {msg("identity-provider-login-label")}
                                    </h2>
                                    <hr className="flex-1 border-border" />
                                </div>
                                <ul
                                    className={
                                        social.providers.length > 3
                                            ? "grid grid-cols-2 gap-2 list-none p-0 m-0"
                                            : "flex flex-col gap-2 list-none p-0 m-0"
                                    }
                                >
                                    {social.providers.map(p => (
                                        <li key={p.alias}>
                                            <a
                                                id={`social-${p.alias}`}
                                                className={buttonOutlineCls}
                                                type="button"
                                                href={p.loginUrl}
                                            >
                                                <SocialProviderIcon providerId={p.providerId} />
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: kcSanitize(p.displayName)
                                                    }}
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                </>
            }
        >
            <div id="kc-form">
                <div id="kc-form-wrapper">
                    {realm.password && (
                        <form
                            id="kc-form-login"
                            className="flex flex-col gap-4"
                            onSubmit={() => {
                                setIsLoginButtonDisabled(true);
                                return true;
                            }}
                            action={url.loginAction}
                            method="post"
                        >
                            {!usernameHidden && (
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="username" className={labelCls}>
                                        {!realm.loginWithEmailAllowed
                                            ? msg("username")
                                            : !realm.registrationEmailAsUsername
                                              ? msg("usernameOrEmail")
                                              : msg("email")}
                                    </label>
                                    <input
                                        tabIndex={2}
                                        id="username"
                                        className={inputCls}
                                        name="username"
                                        defaultValue={login.username ?? ""}
                                        type="text"
                                        autoFocus
                                        autoComplete={
                                            enableWebAuthnConditionalUI
                                                ? "username webauthn"
                                                : "username"
                                        }
                                        aria-invalid={usernameError}
                                    />
                                    {usernameError && (
                                        <span
                                            id="input-error"
                                            className={errorCls}
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(
                                                    messagesPerField.getFirstError("username")
                                                )
                                            }}
                                        />
                                    )}
                                </div>
                            )}

                            <div className="flex items-center justify-between gap-2 text-sm">
                                <div id="kc-form-options">
                                    {realm.rememberMe && !usernameHidden && (
                                        <label className="inline-flex items-center gap-2 cursor-pointer text-foreground">
                                            <input
                                                tabIndex={3}
                                                id="rememberMe"
                                                name="rememberMe"
                                                type="checkbox"
                                                defaultChecked={!!login.rememberMe}
                                                className="size-4 rounded border-input text-primary focus-visible:ring-2 focus-visible:ring-ring/50 cursor-pointer"
                                            />
                                            {msg("rememberMe")}
                                        </label>
                                    )}
                                </div>
                            </div>

                            <div id="kc-form-buttons" className="flex flex-col gap-2">
                                <input
                                    tabIndex={4}
                                    disabled={isLoginButtonDisabled}
                                    className={buttonPrimaryCls}
                                    name="login"
                                    id="kc-login"
                                    type="submit"
                                    value={msgStr("doLogIn")}
                                />
                            </div>
                        </form>
                    )}
                </div>
            </div>
            {enableWebAuthnConditionalUI && (
                <>
                    <form id="webauth" action={url.loginAction} method="post">
                        <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                        <input type="hidden" id="authenticatorData" name="authenticatorData" />
                        <input type="hidden" id="signature" name="signature" />
                        <input type="hidden" id="credentialId" name="credentialId" />
                        <input type="hidden" id="userHandle" name="userHandle" />
                        <input type="hidden" id="error" name="error" />
                    </form>

                    {authenticators !== undefined && authenticators.authenticators.length !== 0 && (
                        <form id="authn_select" className="flex flex-col gap-2">
                            {authenticators.authenticators.map((authenticator, i) => (
                                <input
                                    key={i}
                                    type="hidden"
                                    name="authn_use_chk"
                                    readOnly
                                    value={authenticator.credentialId}
                                />
                            ))}
                        </form>
                    )}

                    <input
                        id={webAuthnButtonId}
                        type="button"
                        className={buttonOutlineCls}
                        value={msgStr("passkey-doAuthenticate")}
                    />
                </>
            )}
        </Template>
    );
}
