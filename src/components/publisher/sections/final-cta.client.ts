import { type ModalSource, openRequestAccess } from "@/stores/request-access"

const ctaButtons = document.querySelectorAll<HTMLButtonElement>(
  "[data-publisher-final-cta]",
)

for (const btn of ctaButtons) {
  // The attribute value is the typed source FinalCta.astro and
  // HomeFinalCta.astro render.
  const source = btn.dataset["publisherFinalCta"] as ModalSource
  btn.addEventListener("click", () => {
    openRequestAccess(source)
  })
}
