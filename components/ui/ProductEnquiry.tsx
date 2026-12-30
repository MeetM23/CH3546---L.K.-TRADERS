import type { ProductId } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { fill } from "@/lib/whatsapp";
import type { ButtonVariant } from "./Button";
import { WhatsAppButton } from "./WhatsAppButton";

/** WhatsApp button with a message already naming the product. */
export async function ProductEnquiry({ id, variant, className }: { id: ProductId; variant?: ButtonVariant; className?: string }) {
  const { t } = await getI18n();
  const product = t.products[id].name;
  const label = fill(t.common.enquireAbout, { product });

  return (
    <WhatsAppButton
      message={fill(t.whatsapp.product, { product })}
      label={`${label} (WhatsApp, ${t.common.opensNewTab})`}
      variant={variant}
      className={className}
    >
      {label}
    </WhatsAppButton>
  );
}
