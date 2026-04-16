import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import yodiwoLogo from "./assets/yodiwo.svg";

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        bodyClassName,
        kcContext,
        i18n,
        doUseDefaultCss,
        classes,
        children
    } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;

    const { realm, auth, url, message, isAppInitiatedAction } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName || realm.name);
    }, []);

    // We replace the default kc html/body classes with our own so the Tailwind
    // tokens drive the page chrome instead of PatternFly's login.css.
    useSetClassName({
        qualifiedName: "html",
        className: ""
    });

    useSetClassName({
        qualifiedName: "body",
        className: bodyClassName ?? "min-h-screen bg-background text-foreground font-sans"
    });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const showAttemptedUsername =
        auth !== undefined && auth.showUsername && !auth.showResetCredentials;

    const messageBannerClass = (() => {
        if (!message) return "";
        switch (message.type) {
            case "error":
                return "border-destructive/30 bg-destructive/10 text-destructive";
            case "warning":
                return "border-amber-500/30 bg-amber-50 text-amber-900";
            case "success":
                return "border-emerald-500/30 bg-emerald-50 text-emerald-900";
            case "info":
            default:
                return "border-primary/30 bg-primary/10 text-primary";
        }
    })();

    return (
        <div className="min-h-screen flex flex-col bg-background">
            {/* Brand top bar */}
            <header
                className="fixed top-0 inset-x-0 h-[62px] flex items-center gap-4 px-6 z-50 shadow-elevated"
                style={{ backgroundColor: "var(--y-brand-dark)" }}
            >
                <div className="shrink-0 flex flex-col items-start">
                    <img src={yodiwoLogo} alt="Yodiwo" className="h-6" />
                    <span
                        className="text-2xs tracking-wide mt-0.5 text-white/70"
                        dangerouslySetInnerHTML={{
                            __html: kcSanitize(realm.displayNameHtml || realm.displayName || realm.name || msgStr("loginTitle"))
                        }}
                    />
                </div>

                <div className="flex-1" />

                {enabledLanguages.length > 1 && (
                    <div id="kc-locale" className="shrink-0">
                        <label htmlFor="kc-current-locale-link" className="sr-only">
                            {msgStr("languages")}
                        </label>
                        <div className="relative inline-flex">
                            <select
                                id="kc-current-locale-link"
                                aria-label={msgStr("languages")}
                                className="appearance-none cursor-pointer bg-white/10 text-white border border-white/25 rounded-md pl-2.5 pr-7 py-1.5 text-xs font-semibold transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                                defaultValue={currentLanguage.languageTag}
                                onChange={e => {
                                    const next = enabledLanguages.find(l => l.languageTag === e.target.value);
                                    if (next) window.location.href = next.href;
                                }}
                            >
                                {enabledLanguages.map(({ languageTag, label }) => (
                                    <option key={languageTag} value={languageTag} className="text-foreground">
                                        {label}
                                    </option>
                                ))}
                            </select>
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-3 text-white/80"
                                fill="currentColor"
                            >
                                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" />
                            </svg>
                        </div>
                    </div>
                )}
            </header>

            {/* Centered card */}
            <main className="flex-1 flex items-start justify-center px-4 pt-[100px] pb-12">
                <div
                    data-slot="card"
                    className="w-full max-w-md flex flex-col gap-4 rounded-xl bg-card text-card-foreground py-6 px-6 ring-1 ring-foreground/10"
                    style={{ boxShadow: "var(--shadow-card)" }}
                >
                    {/* Card header */}
                    <header className="flex flex-col gap-1">
                        {showAttemptedUsername ? (
                            <div id="kc-username" className="flex items-center justify-between gap-2 text-sm">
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
                        ) : (
                            <h1
                                id="kc-page-title"
                                className="font-heading text-xl font-medium leading-snug"
                            >
                                {headerNode}
                            </h1>
                        )}
                        {displayRequiredFields && (
                            <span className="text-xs text-muted-foreground">
                                <span className="text-destructive mr-1">*</span>
                                {msg("requiredFields")}
                            </span>
                        )}
                    </header>

                    {/* Content */}
                    <div id="kc-content">
                        <div id="kc-content-wrapper" className="flex flex-col gap-4">
                            {/* App-initiated actions should not see warning messages about the need to complete the action during login. */}
                            {displayMessage &&
                                message !== undefined &&
                                (message.type !== "warning" || !isAppInitiatedAction) && (
                                    <div
                                        className={`rounded-md border px-3 py-2 text-sm ${messageBannerClass}`}
                                        role={message.type === "error" ? "alert" : "status"}
                                    >
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(message.summary)
                                            }}
                                        />
                                    </div>
                                )}
                            {children}
                            {auth !== undefined && auth.showTryAnotherWayLink && (
                                <form
                                    id="kc-select-try-another-way-form"
                                    action={url.loginAction}
                                    method="post"
                                >
                                    <div className={kcClsx("kcFormGroupClass")}>
                                        <input type="hidden" name="tryAnotherWay" value="on" />
                                        <a
                                            href="#"
                                            id="try-another-way"
                                            className="text-primary text-sm font-medium underline-offset-4 hover:underline"
                                            onClick={event => {
                                                document.forms[
                                                    "kc-select-try-another-way-form" as never
                                                ].requestSubmit();
                                                event.preventDefault();
                                                return false;
                                            }}
                                        >
                                            {msg("doTryAnotherWay")}
                                        </a>
                                    </div>
                                </form>
                            )}
                            {socialProvidersNode}
                            {displayInfo && (
                                <div
                                    id="kc-info"
                                    className="border-t border-border pt-4 mt-2 text-sm text-muted-foreground"
                                >
                                    <div id="kc-info-wrapper">{infoNode}</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
