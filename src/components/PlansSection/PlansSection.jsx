import React, { useState } from 'react';
import './PlansSection.css';
import { FiCheck } from 'react-icons/fi';
import { formatMoney } from '../../data/products';

const MONTHLY_DISCOUNT = 20;
const YEARLY_DISCOUNT = 30;

const PLANS = [
  {
    name: 'Solo',
    type: 'THE LITTLE PICK-ME-UP',
    desc: 'For the one-peaceful-cup-a-day ritual.',
    originalPrice: 540,
    intervalNote: 'One 250g bag, freshly roasted',
    features: [
      'Your choice of any core roast',
      'Small-batch roasted to order',
      'Free tracked shipping',
    ],
    cta: 'Choose Solo →',
    featured: false,
    delayClass: '',
  },
  {
    name: 'Daily',
    type: 'A LITTLE MORE TO LOVE',
    desc: 'For joyful mornings and afternoon resets.',
    originalPrice: 990,
    intervalNote: 'Two 250g bags, mix and match',
    features: [
      'Two single-origin coffees',
      'Early access to micro-lot drops',
      'Free shipping + Brew guide',
      '10% off all extra add-ons',
    ],
    cta: 'Choose Daily ↗',
    featured: true,
    delayClass: 'reveal-delay-1',
  },
  {
    name: 'Enthusiast',
    type: 'FOR THE COFFEE HOUSE',
    desc: 'For the curious, generous, and caffeine devotees.',
    originalPrice: 1450,
    intervalNote: 'Three 250g bags, customizable',
    features: [
      'Three premium coffees',
      'Exclusive seasonal lot included',
      'Free priority express shipping',
      '15% off all gear & accessories',
    ],
    cta: 'Choose Enthusiast →',
    featured: false,
    delayClass: 'reveal-delay-2',
  },
];

export default function PlansSection({ onSelectPlan }) {
  const [yearly, setYearly] = useState(false);

  const toggleBilling = () => {
    setYearly(prev => !prev);
  };

  const discountPercent = yearly ? YEARLY_DISCOUNT : MONTHLY_DISCOUNT;
  const billingLabel = yearly ? 'Yearly' : 'Monthly';

  return (
    <section className="plans-section" id="plans">
      <div className="section-wrap">
        <div className="plans-header reveal">
          <div className="section-eyebrow">✦ YOUR COFFEE, ON REPEAT</div>
          <h2 className="section-title">
            Make room for<br />
            <em>better mornings.</em>
          </h2>
          <p className="section-desc" style={{ margin: '14px auto 0' }}>
            Enjoy flat {MONTHLY_DISCOUNT}% off monthly or {YEARLY_DISCOUNT}% off annual subscriptions. Pause anytime, zero commitments.
          </p>
          <div className="billing-switch-wrap">
            <span className={!yearly ? 'billing-active' : ''}>
              Monthly <b className="save-pill save-pill-warm">{MONTHLY_DISCOUNT}% OFF</b>
            </span>
            <button
              id="billingToggle"
              className={`toggle-switch ${yearly ? 'on' : ''}`}
              role="switch"
              aria-checked={yearly}
              aria-label="Toggle annual billing discount"
              onClick={toggleBilling}
            >
              <i />
            </button>
            <span className={yearly ? 'billing-active' : ''}>
              Yearly <b className="save-pill">SAVE {YEARLY_DISCOUNT}%</b>
            </span>
          </div>
        </div>

        <div className="plan-grid">
          {PLANS.map(plan => {
            const monthlyDiscounted = Math.round(plan.originalPrice * (1 - MONTHLY_DISCOUNT / 100));
            const yearlyDiscounted = Math.round(plan.originalPrice * (1 - YEARLY_DISCOUNT / 100));
            const activePrice = yearly ? yearlyDiscounted : monthlyDiscounted;
            const savingsPerMonth = plan.originalPrice - activePrice;

            return (
              <article
                key={plan.name}
                className={`plan-card ${plan.featured ? 'featured-plan' : ''} reveal ${plan.delayClass}`.trim()}
              >
                {plan.featured && <div className="popular-badge">THE CROWD FAVOURITE</div>}
                <div className="plan-top-row">
                  <span className="plan-type">{plan.type}</span>
                  <span className="plan-discount-badge">{discountPercent}% OFF</span>
                </div>
                <h3>{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>
                <div className="plan-price-wrap">
                  <del className="plan-price-original" aria-label={`Original price ${formatMoney(plan.originalPrice)}`}>
                    {formatMoney(plan.originalPrice)}
                  </del>
                  <strong
                    className="plan-price-val"
                    data-month={monthlyDiscounted}
                    data-year={yearlyDiscounted}
                  >
                    {formatMoney(activePrice)}
                  </strong>
                  <span>/ month</span>
                </div>
                <span className="plan-savings-note">
                  You save {formatMoney(savingsPerMonth)}/mo{yearly ? ` (${formatMoney(savingsPerMonth * 12)}/yr)` : ''}
                </span>
                <span className="plan-interval-note">{plan.intervalNote}</span>
                <ul className="plan-features-list">
                  {plan.features.map(feature => (
                    <li key={feature}>
                      <FiCheck size={13} style={{ color: 'var(--green)', marginRight: 7, flexShrink: 0 }} /> {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`${plan.featured ? 'btn-pill-primary' : 'btn-pill-secondary'} plan-select`}
                  data-plan={plan.name}
                  onClick={() =>
                    onSelectPlan &&
                    onSelectPlan({
                      name: plan.name,
                      price: activePrice,
                      originalPrice: plan.originalPrice,
                      discountPercent,
                      billingLabel,
                    })
                  }
                >
                  {plan.cta}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
