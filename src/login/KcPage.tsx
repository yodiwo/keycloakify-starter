import "./theme/index.css";

import { Suspense, lazy } from "react";
import type { ClassKey } from "keycloakify/login";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import DefaultPage from "keycloakify/login/DefaultPage";
import Template from "./Template";
import Login from "./pages/Login";
import LoginUsername from "./pages/LoginUsername";
import OtpForm from "./pages/OtpForm";
import EmailConfirmation from "./pages/EmailConfirmation";
import EmailConfirmationError from "./pages/EmailConfirmationError";
import ViewEmail from "./pages/ViewEmail";
import ViewEmailContinuation from "./pages/ViewEmailContinuation";
const UserProfileFormFields = lazy(
    () => import("keycloakify/login/UserProfileFormFields")
);

const doMakeUserConfirmPassword = true;

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    case "login.ftl":
                        return (
                            <Login
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    case "login-username.ftl":
                        return (
                            <LoginUsername
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    case "otp-form.ftl":
                        return (
                            <OtpForm
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    case "email-confirmation.ftl":
                        return (
                            <EmailConfirmation
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    case "email-confirmation-error.ftl":
                        return (
                            <EmailConfirmationError
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    case "view-email.ftl":
                        return (
                            <ViewEmail
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    case "view-email-continuation.ftl":
                        return (
                            <ViewEmailContinuation
                                {...{ kcContext, i18n, classes }}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                    default:
                        return (
                            <DefaultPage
                                kcContext={kcContext}
                                i18n={i18n}
                                classes={classes}
                                Template={Template}
                                doUseDefaultCss={false}
                                UserProfileFormFields={UserProfileFormFields}
                                doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}

const classes = {
    kcInputClass:
        "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
    kcLabelClass: "text-sm font-medium text-foreground",
    kcInputErrorMessageClass: "text-xs text-destructive mt-1 block",
    kcButtonClass: "inline-flex shrink-0 items-center justify-center rounded-md h-9 px-3 text-sm font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
    kcButtonPrimaryClass: "w-full bg-primary text-primary-foreground hover:bg-primary/80",
    kcButtonDefaultClass: "w-full border border-border bg-background text-foreground hover:bg-muted hover:text-foreground",
    kcButtonBlockClass: "w-full",
    kcButtonLargeClass: "h-10 px-4",
    kcFormGroupClass: "flex flex-col gap-1.5",
    kcFormClass: "flex flex-col gap-4",
    kcFormSettingClass: "flex items-center justify-between gap-2 text-sm",
    kcFormButtonsClass: "flex flex-col gap-2",
    kcFormSocialAccountSectionClass: "flex flex-col gap-3",
    kcFormSocialAccountListClass: "flex flex-col gap-2 list-none p-0 m-0",
    kcFormSocialAccountListGridClass: "grid grid-cols-2 gap-2 list-none p-0 m-0",
    kcFormSocialAccountListButtonClass:
        "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md h-9 px-3 text-sm font-medium border border-border bg-background text-foreground transition-all cursor-pointer hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
    kcFormSocialAccountNameClass: "text-sm",
    kcCheckClass: "flex items-center gap-2",
    kcCheckInputClass: "size-4 rounded border-input text-primary focus-visible:ring-2 focus-visible:ring-ring/50 cursor-pointer",
    kcCheckLabelClass: "text-sm text-foreground cursor-pointer",
    kcSignUpClass: "text-sm text-muted-foreground",
    kcFeedbackAreaClass: "rounded-md border px-3 py-2 text-sm",
    kcAlertClass: "rounded-md border px-3 py-2 text-sm",
    kcTextareaClass:
        "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    kcSelectAuthListItemClass: "flex items-center gap-3 rounded-md border border-border p-3 cursor-pointer hover:bg-muted transition-colors",
    kcSelectAuthListItemHeadingClass: "text-sm font-medium text-foreground",
    kcSelectAuthListItemDescriptionClass: "text-xs text-muted-foreground",
    kcInputHelperTextBeforeClass: "text-xs text-muted-foreground mb-1",
    kcInputHelperTextAfterClass: "text-xs text-muted-foreground mt-1"
} satisfies { [key in ClassKey]?: string };
