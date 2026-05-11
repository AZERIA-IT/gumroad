# frozen_string_literal: true

class PurchaseOfferCodeDiscount < ApplicationRecord
  belongs_to :purchase, optional: true
  belongs_to :offer_code, optional: true

  validates :purchase, presence: true, uniqueness: true
  validates :offer_code, presence: true
  validates :offer_code_amount, presence: true
  validates :pre_discount_minimum_price_cents, presence: true

  alias_attribute :duration_in_billing_cycles, :duration_in_months

  def amount_off(price_cents)
    return offer_code_amount unless offer_code_is_percent?

    (price_cents * (offer_code_amount / 100.0)).round
  end
end
