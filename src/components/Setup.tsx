import { Section } from './ui'

const LINK = 'underline underline-offset-3'

export function Setup() {
  return (
    <Section
      id="key"
      title="Create your Spotify API key"
      intro="Duckify needs it to show your library and search. It is free, and Duckify shows you the same steps after you log in."
    >
      <ol className="marker:font-display mt-8 max-w-[68ch] list-decimal space-y-5 pl-7 marker:font-semibold">
        <li className="pl-2">
          Open the{' '}
          <a className={LINK} href="https://developer.spotify.com/dashboard">
            Spotify developer dashboard
          </a>{' '}
          and log in with the same Premium account you use in Duckify.
        </li>
        <li className="pl-2">
          Click Create app. Any name and description will do. Under Redirect URIs, enter exactly this address:
          <code className="bg-raised mt-2.5 block w-fit max-w-full rounded-lg px-3.5 py-2 font-mono text-[15px] break-all select-all">
            http://127.0.0.1:8898/login
          </code>
        </li>
        <li className="pl-2">Accept the terms and click Save. If Spotify asks which API you will use, choose Web API.</li>
        <li className="pl-2">
          Copy the Client ID, paste it into Duckify and click Connect. Then allow access in your browser. You don't need
          the Client secret.
        </li>
      </ol>
      <p className="text-soft mt-6">
        You can change the key later in Settings, under Account. Spotify Soloist uses a different key, which doesn't
        replace this one.
      </p>
    </Section>
  )
}
