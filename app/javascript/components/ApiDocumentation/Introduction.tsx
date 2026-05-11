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
        <h2 className="grow">Command line</h2>
      </CardContent>
      <CardContent>
        <div className="grid grow gap-4">
          <p>
            Prefer terminal workflows? Install the <a href="https://github.com/antiwork/gumroad-cli">Gumroad CLI</a> to
            manage products, sales, payouts, licenses, and more from your shell or an AI coding agent.
          </p>
          <CodeSnippet caption="Install the Gumroad CLI">
            curl -fsSL https://gumroad.com/install-cli.sh | sh
          </CodeSnippet>
        </div>
      </CardContent>
    </Card>
  </>
);
