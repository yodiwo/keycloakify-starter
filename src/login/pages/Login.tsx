/**
 * Combined Username + Password login page (login.ftl) with optional WebAuthn passkey support.
 * Restyled to match the CarbonCalculator design system (Tailwind v4 + shared-styles tokens).
 */
import type { JSX } from "keycloakify/tools/JSX";
import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useIsPasswordRevealed } from "keycloakify/tools/useIsPasswordRevealed";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { useScript } from "keycloakify/login/pages/Login.useScript";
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

export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const {
        social,
        realm,
        url,
        usernameHidden,
        login,
        auth,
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

    const usernameError = messagesPerField.existsError("username", "password");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!usernameError}
            headerNode={msg("loginAccountTitle")}
            displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <div id="kc-registration-container">
                    <div id="kc-registration" className="text-sm text-muted-foreground">
                        <span>
                            {msg("noAccount")}{" "}
                            <a tabIndex={8} href={url.registrationUrl} className={linkCls}>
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
                                                    messagesPerField.getFirstError(
                                                        "username",
                                                        "password"
                                                    )
                                                )
                                            }}
                                        />
                                    )}
                                </div>
                            )}

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="password" className={labelCls}>
                                    {msg("password")}
                                </label>
                                <PasswordWrapper i18n={i18n} passwordInputId="password">
                                    <input
                                        tabIndex={3}
                                        id="password"
                                        className={`${inputCls} pr-10`}
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        aria-invalid={usernameError}
                                    />
                                </PasswordWrapper>
                                {usernameHidden && usernameError && (
                                    <span
                                        id="input-error"
                                        className={errorCls}
                                        aria-live="polite"
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(
                                                messagesPerField.getFirstError(
                                                    "username",
                                                    "password"
                                                )
                                            )
                                        }}
                                    />
                                )}
                            </div>

                            {(realm.rememberMe && !usernameHidden) || realm.resetPasswordAllowed ? (
                                <div className="flex items-center justify-between gap-2 text-sm">
                                    <div id="kc-form-options">
                                        {realm.rememberMe && !usernameHidden && (
                                            <label className="inline-flex items-center gap-2 cursor-pointer text-foreground">
                                                <input
                                                    tabIndex={5}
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
                                    <div>
                                        {realm.resetPasswordAllowed && (
                                            <a
                                                tabIndex={6}
                                                href={url.loginResetCredentialsUrl}
                                                className={linkCls}
                                            >
                                                {msg("doForgotPassword")}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ) : null}

                            <div id="kc-form-buttons" className="flex flex-col gap-2">
                                <input
                                    type="hidden"
                                    id="id-hidden-input"
                                    name="credentialId"
                                    value={auth.selectedCredential}
                                />
                                <input
                                    tabIndex={7}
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

function PasswordWrapper(props: { i18n: I18n; passwordInputId: string; children: JSX.Element }) {
    const { i18n, passwordInputId, children } = props;

    const { msgStr } = i18n;

    const { isPasswordRevealed, toggleIsPasswordRevealed } = useIsPasswordRevealed({
        passwordInputId
    });

    return (
        <div className="relative">
            {children}
            <button
                type="button"
                className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                aria-label={msgStr(isPasswordRevealed ? "hidePassword" : "showPassword")}
                aria-controls={passwordInputId}
                onClick={toggleIsPasswordRevealed}
            >
                {isPasswordRevealed ? (
                    // Eye-off
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                ) : (
                    // Eye
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                )}
            </button>
        </div>
    );
}
