# EARTH WAR — Auto Publisher

## Before enabling
This automation targets the existing @earthwar.kr account and the current Supabase season. It is disabled by default for scheduled posts. A manual `preview` run only renders a synthetic scenario. No live tests can be performed until the account owner authorizes Meta.

1. Convert the Instagram account to a Professional account, connect a Facebook Page, create/configure a Meta app for Instagram API with Facebook Login. Complete any required Page publishing authorization, account 2FA, and app-role/permission setup.
2. In Meta Graph API Explorer, obtain a user access token for your app. Request instagram_basic, instagram_content_publish, instagram_manage_insights, pages_show_list and pages_read_engagement as applicable to your app. Use a long-lived token where permitted; track expiry and rotate before expiration. Never commit or post a token in chat.
3. Identify your Instagram professional account's numeric Graph ID (e.g. /me/accounts?fields=id,name,instagram_business_account{id,username} with an appropriately scoped token). Confirm username earthwar.kr.
4. Repository Settings > Secrets and variables > Actions:
   - Secrets: EW_META_TOKEN (authorized Facebook user access token), EW_ADMIN_KEY (existing Earth War 43-character admin key).
   - Variables: EW_IG_ID (numeric Instagram professional account ID), EW_IG_USERNAME (optional, defaults to earthwar.kr), EW_GRAPH_VERSION (optional, defaults to v27.0), EW_SEED_MEDIA_ID (only if the previous reel cannot be identified by the expected exact caption header; this is its numeric Graph media ID, not Instagram shortcode).
   - Leave EW_AUTO_ENABLED unset or false until tests are successful.
5. Actions > EARTH WAR Auto Publisher > Run workflow (main):
   - preview: produces a synthetic MP4, JPEG cover, caption and QA report; no credentials needed and no database writes.
   - check: checks authorized account, admin access, and metrics on the exact preceding owned reel, without changing game state.
   - publish: actual posting; new daily reservations accepted 18:00–21:00 KST. Manual mode publishes when ready; schedule mode waits until 20:00 KST.
6. After successful check and review of a preview, set repository variable EW_AUTO_ENABLED=true to opt into daily automation. GitHub schedule begins 19:45 KST, gathers data no earlier than 19:50 and posts no earlier than 20:00. Scheduled execution and Meta processing are not guaranteed to the minute.
7. After each post, the database is settled only after Meta returns a media ID; future jobs use that posted ID. If no unique prior reel is found, specify EW_SEED_MEDIA_ID. The first battle counts the preceding teaser; the teaser can still be created and posted manually before starting the pipeline.

## Direct Studio button (optional)
For the authenticated Studio's Meta connection check and publish buttons, create a fine-grained GitHub personal access token restricted to this repository with Actions: Read and write permission. Register it in Supabase Edge Function Secrets as EW_GITHUB_DISPATCH_TOKEN. Do not use a broad classic token or put it into browser code. The server checks the administrator key before dispatching; without this secret, the buttons display a setup message. GitHub's own Run workflow remains available without the dispatch token.
To recover a stale reserved or uploaded job, use the Studio's unpublished-job cancel button only after checking the status. The immutable job ID prevents an old worker from publishing after cancellation; jobs already entering publishing cannot be cancelled this way.

## Reliability / limitations
- Fixed 22 seconds, 24 fps, 1080×1920, H.264/AAC. Headless deterministic renderer from historical pinned studio commit. No browser recording or device kept on.
- The same rendering code makes bilingual caption, five tags and JPEG cover. The cover uses a private dedicated storage bucket with one-hour signed URL. Video uses the Meta resumable binary upload endpoint. Storage keys remain on the server.
- Missing likes/reposts/saves never become zeros. API errors stop processing. Counts are the values returned at the time of capture and may not reflect all recent interactions.
- Daily job journal prevents concurrent settlement and remembers source media, container and published media. Before publish, the unique EW-Sxx-Dxx caption marker is checked. Uncertain publish outcomes are reconciled by marker; if not found, stop instead of retrying the non-idempotent publish call. No new-day stale job is auto-posted.
- Once the workflow enters publishing, do not manually post a duplicate or reset the job. A published job can be settled by rerunning publish. If a reserved/uploaded job is stale or an expired container must be replaced, inspect it with the operator before changing server state.
- Poll threshold changes only for the next poll: 5/10/25/50/101/250/500 by follower tiers. The current poll keeps its existing criterion.
- Public viewer data and admin authentication unchanged. The code is in a public repository; secrets must only be GitHub Actions secrets (never variables, URL parameters, logs, screenshots or source). Do not grant untrusted users write access to the branch.
- No paid server service has been provisioned. GitHub Actions usage and Supabase storage/API quotas remain subject to account limits.
- Scheduled publish stops when a season ends; start the next season with the administrator tool and post its teaser first.
