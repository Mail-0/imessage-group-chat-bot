export default function Home() {
  return (
    <main>
      <h1>AI bot for iMessage group chats</h1>
      <p>
        This app receives Keiki turns at <code>/api/keiki</code> and answers in a group chat only when someone
        addresses it by name. Connect it with <code>npx @onkeiki/cli init</code>, add the agent&apos;s line to a group and
        mention it.
      </p>
      <p>
        <a href="https://onkeiki.com/docs/external-harness">Read the external harness guide</a>
      </p>
    </main>
  )
}
