import { Link } from "@inertiajs/react";
import React from "react";

import { Card, CardContent } from "$app/components/ui/Card";
import CodeSnippet from "$app/components/ui/CodeSnippet";

export const Introduction = () => (
  <>
    <Card id="api-intro">
      <CardContent>
        <p className="grow">
          The Gumroad OAuth API is based around REST. We return JSON for every request, including{" "}
          <a href="#api-errors">errors</a>.
        </p>
      </CardContent>
      <CardContent>
        <div className="flex grow flex-col gap-4">
          <p>
            To start using the API, you'll need to{" "}
            <Link href="/settings/advanced#application-form">register your OAuth application</Link>. Note: The{" "}
            <a href="#licenses">Verify License API endpoint</a> does not require an OAuth application.
          </p>
          <p>After creating an application, you'll be given a unique application id and application secret.</p>
        </div>
      </CardContent>
    </Card>

    <Card id="api-cli">
      <CardContent>
        <div className="flex grow flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm tracking-wide text-muted uppercase">Command line</p>
            <h2>Build faster with the Gumroad CLI</h2>
            <p>
              Authenticate once, inspect products and sales, and call the same API from your terminal or agent
              workflows.
            </p>
          </div>
          <CodeSnippet caption="Install with Homebrew">brew install antiwork/cli/gumroad</CodeSnippet>
          <p>
            <a href="https://github.com/antiwork/gumroad-cli" target="_blank" rel="noopener noreferrer">
              View the Gumroad CLI on GitHub
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  </>
);
