import { PRICING_CONFIG } from '../data/pricingConfig';

/**
 * Format currency string (INR ₹ or USD $)
 */
export function formatCurrency(amount, currency = '₹') {
  if (isNaN(amount)) return `${currency}0`;
  const formattedNumber = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(amount);
  return `${currency}${formattedNumber}`;
}

/**
 * Calculate the exact itemized price breakdown from the user's project state.
 */
export function calculateProjectCost(state) {
  const {
    projectTypeId = 'business_website',
    pageCount = 5,
    selectedDesignIds = ['template_custom'],
    selectedFeatureIds = [],
    selectedIntegrationIds = [],
    selectedAutomationIds = [],
    customAutomations = [],
    selectedAiFeatureIds = [],
    customAiFeatures = [],
    customRequirements = []
  } = state;

  // 1. Base Project Type Calculation
  const projectTypeObj = PRICING_CONFIG.projectTypes.find(p => p.id === projectTypeId) 
    || PRICING_CONFIG.projectTypes[1];

  const basePrice = projectTypeObj.basePrice;
  const includedPages = projectTypeObj.includedPages;
  const extraPages = Math.max(0, pageCount - includedPages);
  const extraPagesCost = extraPages * projectTypeObj.extraPagePrice;
  const totalPagesCost = basePrice + extraPagesCost;

  // 2. Design Tiers
  let designCost = 0;
  const itemizedDesign = [];
  selectedDesignIds.forEach(id => {
    const item = PRICING_CONFIG.designTiers.find(d => d.id === id);
    if (item && item.price > 0) {
      designCost += item.price;
      itemizedDesign.push({ id: item.id, name: item.name, price: item.price });
    }
  });

  // 3. Features
  let featuresCost = 0;
  const itemizedFeatures = [];
  selectedFeatureIds.forEach(id => {
    const item = PRICING_CONFIG.featuresList.find(f => f.id === id);
    if (item) {
      featuresCost += item.price;
      itemizedFeatures.push({ id: item.id, name: item.name, price: item.price });
    }
  });

  // 4. Integrations
  let integrationsCost = 0;
  const itemizedIntegrations = [];
  selectedIntegrationIds.forEach(id => {
    const item = PRICING_CONFIG.integrationsList.find(i => i.id === id);
    if (item) {
      integrationsCost += item.price;
      itemizedIntegrations.push({ id: item.id, name: item.name, price: item.price });
    }
  });

  // 5. Automations (Predefined + Custom)
  let automationsCost = 0;
  const itemizedAutomations = [];
  selectedAutomationIds.forEach(id => {
    const item = PRICING_CONFIG.automationsList.find(a => a.id === id);
    if (item) {
      automationsCost += item.price;
      itemizedAutomations.push({ id: item.id, name: item.name, price: item.price });
    }
  });

  customAutomations.forEach(custom => {
    const itemPrice = (custom.price || 9500) * (custom.quantity || 1);
    automationsCost += itemPrice;
    itemizedAutomations.push({
      id: custom.id,
      name: custom.name || 'Custom Automation',
      price: itemPrice,
      isCustom: true
    });
  });

  // 6. AI Features (Predefined + Custom)
  let aiFeaturesCost = 0;
  const itemizedAiFeatures = [];
  selectedAiFeatureIds.forEach(id => {
    const item = PRICING_CONFIG.aiFeaturesList.find(ai => ai.id === id);
    if (item) {
      aiFeaturesCost += item.price;
      itemizedAiFeatures.push({ id: item.id, name: item.name, price: item.price });
    }
  });

  customAiFeatures.forEach(custom => {
    const itemPrice = (custom.price || 18000) * (custom.quantity || 1);
    aiFeaturesCost += itemPrice;
    itemizedAiFeatures.push({
      id: custom.id,
      name: custom.name || 'Custom AI Feature',
      price: itemPrice,
      isCustom: true
    });
  });

  // 7. Custom Unlisted Requirements
  let customRequirementsCost = 0;
  const itemizedCustomReqs = [];
  customRequirements.forEach(req => {
    const itemPrice = (req.price || 8000) * (req.quantity || 1);
    customRequirementsCost += itemPrice;
    itemizedCustomReqs.push({
      id: req.id,
      name: req.name || 'Custom Requirement',
      price: itemPrice,
      isCustom: true
    });
  });

  // Total Exact Subtotal
  const totalSubtotal = 
    totalPagesCost + 
    designCost + 
    featuresCost + 
    integrationsCost + 
    automationsCost + 
    aiFeaturesCost + 
    customRequirementsCost;

  // Calculate Range (+/- estimateMarginPct)
  const minEstimate = Math.round(totalSubtotal * (1 - PRICING_CONFIG.estimateMarginPct));
  const maxEstimate = Math.round(totalSubtotal * (1 + PRICING_CONFIG.estimateMarginPct));

  return {
    projectType: projectTypeObj,
    pageCount,
    extraPages,
    extraPagesCost,
    basePrice,
    totalPagesCost,
    designCost,
    featuresCost,
    integrationsCost,
    automationsCost,
    aiFeaturesCost,
    customRequirementsCost,
    itemizedDesign,
    itemizedFeatures,
    itemizedIntegrations,
    itemizedAutomations,
    itemizedAiFeatures,
    itemizedCustomReqs,
    subtotal: totalSubtotal,
    minEstimate,
    maxEstimate,
    formattedSubtotal: formatCurrency(totalSubtotal),
    formattedRange: `${formatCurrency(minEstimate)} – ${formatCurrency(maxEstimate)}`
  };
}
