import * as React from "react";

import { hasNode } from "../lib/present";
import { cn } from "../lib/utils";
import { Card, CardBody } from "../primitives/card";
import { PageDescription, PageTitle } from "../primitives/typography";

const AuthCard = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, children, ...props }, ref) => (
    <Card ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <CardBody>{children}</CardBody>
    </Card>
  ),
);
AuthCard.displayName = "AuthCard";

const AuthHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mb-6 space-y-1 text-center", className)}
    {...props}
  />
));
AuthHeader.displayName = "AuthHeader";

const AuthDivider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, children = "or", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "my-4 flex items-center gap-3 text-xs text-muted-foreground",
      className,
    )}
    {...props}
  >
    <span className="h-px flex-1 bg-border" />
    <span>{children}</span>
    <span className="h-px flex-1 bg-border" />
  </div>
));
AuthDivider.displayName = "AuthDivider";

interface AuthScreenProps extends Omit<React.ComponentProps<"main">, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  cardClassName?: string;
}

/** The auth template (shadcn's login block): a centred card on the page background. */
const AuthScreen = React.forwardRef<HTMLElement, AuthScreenProps>(
  (
    { title, description, icon, footer, cardClassName, children, ...props },
    ref,
  ) => (
    <main
      ref={ref}
      data-slot="auth-screen"
      className="flex min-h-svh items-center justify-center bg-background px-4 py-12"
      {...props}
    >
      <AuthCard className={cardClassName}>
        <AuthHeader>
          {hasNode(icon) ? (
            <div className="mx-auto flex size-9 items-center justify-center text-3xl [&>svg]:size-8">
              {icon}
            </div>
          ) : null}
          <PageTitle align="center">{title}</PageTitle>
          {hasNode(description) ? (
            <PageDescription className="text-center">
              {description}
            </PageDescription>
          ) : null}
        </AuthHeader>
        <div
          data-slot="auth-body"
          className="grid gap-3 [&_button]:w-full [&>a]:w-full"
        >
          {children}
        </div>
        {hasNode(footer) ? (
          <div className="mt-5 text-center text-xs text-muted-foreground">
            {footer}
          </div>
        ) : null}
      </AuthCard>
    </main>
  ),
);
AuthScreen.displayName = "AuthScreen";

interface AuthStatusProps extends Omit<AuthScreenProps, "children"> {
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

/** Focused success/error state used after authentication actions. */
const AuthStatus = React.forwardRef<HTMLElement, AuthStatusProps>(
  ({ actions, children, ...props }, ref) => (
    <AuthScreen ref={ref} {...props}>
      {children}
      {hasNode(actions) ? (
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {actions}
        </div>
      ) : null}
    </AuthScreen>
  ),
);
AuthStatus.displayName = "AuthStatus";

export { AuthCard, AuthDivider, AuthHeader, AuthScreen, AuthStatus };
export type { AuthScreenProps, AuthStatusProps };
