import React, { useState, useRef, useEffect } from 'react';

const PLATFORMS = {
    'sap-commerce': {
        name: 'SAP Commerce Cloud',
        aka: 'Hybris',
        icon: '🏢',
        ootb: ['Product Content Management', 'Order Management', 'Promotion Engine', 'Solr Search', 'B2B/B2C Accelerators', 'Assisted Service Module', 'SmartEdit', 'Personalization'],
        customAreas: ['Custom cockpits', 'ERP Integration (SAP ECC/S4HANA)', 'Spartacus frontend', 'Custom checkout flows', 'Custom promotion rules']
    },
    'adobe-aem': {
        name: 'Adobe Experience Manager',
        aka: 'AEM',
        icon: '🎨',
        ootb: ['Sites (WCM)', 'Assets (DAM)', 'Forms', 'Headless CMS', 'Experience Fragments', 'Content Fragments', 'Multi-site Manager', 'Translation Integration'],
        customAreas: ['Custom components (HTL)', 'Sling Models', 'OSGi services', 'Workflows', 'DAM metadata schemas', 'Dispatcher configuration']
    },
    'sitecore': {
        name: 'Sitecore XP/XM',
        aka: 'Sitecore',
        icon: '🔮',
        ootb: ['Experience Editor', 'Personalization & Testing', 'Marketing Automation', 'Analytics', 'Forms', 'Headless (JSS)', 'SXA', 'Content Hub'],
        customAreas: ['Custom renderings', 'Pipeline processors', 'Personalization rules', 'xConnect integrations', 'Solr/Coveo search']
    },
    'sfcc': {
        name: 'Salesforce Commerce Cloud',
        aka: 'SFCC / Demandware',
        icon: '☁️',
        ootb: ['SFRA', 'Business Manager', 'Order Management', 'Einstein AI', 'Page Designer', 'B2C Commerce APIs', 'OCAPI/SCAPI'],
        customAreas: ['Cartridge development', 'Custom controllers', 'OCAPI extensions', 'CRM integration', 'Custom Jobs']
    },
    'magento': {
        name: 'Adobe Commerce',
        aka: 'Magento',
        icon: '🛒',
        ootb: ['Page Builder', 'Inventory Management', 'B2B Module', 'PWA Studio', 'GraphQL API', 'Admin Panel', 'Multi-store'],
        customAreas: ['Custom modules', 'Theme development', 'API extensions', 'ERP integrations', 'Payment gateway integrations']
    },
    'commercetools': {
        name: 'commercetools',
        aka: 'CT',
        icon: '⚡',
        ootb: ['Headless Commerce APIs', 'Product Information', 'Cart & Checkout', 'Order Management', 'Customer Management', 'Promotions'],
        customAreas: ['API Extensions', 'Custom Types', 'Subscriptions', 'Import/Export', 'Frontend integration']
    },
    'shopify-plus': {
        name: 'Shopify Plus',
        aka: 'Shopify',
        icon: '🛍️',
        ootb: ['Online Store', 'Checkout', 'Shopify Flow', 'Launchpad', 'Scripts', 'Wholesale Channel', 'Multi-location Inventory'],
        customAreas: ['Theme development (Liquid)', 'Custom apps', 'Storefront API', 'Checkout extensions', 'Shopify Functions']
    },
    'bigcommerce': {
        name: 'BigCommerce',
        aka: 'BC',
        icon: '🏪',
        ootb: ['Stencil Storefront', 'Page Builder', 'Multi-Storefront', 'B2B Edition', 'Headless Commerce', 'Channel Manager'],
        customAreas: ['Stencil themes', 'Custom widgets', 'API integrations', 'Checkout SDK', 'App extensions']
    },
    'vtex': {
        name: 'VTEX',
        aka: 'VTEX',
        icon: '🌐',
        ootb: ['Store Framework', 'VTEX IO', 'Order Management', 'Marketplace', 'Intelligent Search', 'Master Data'],
        customAreas: ['Custom apps (VTEX IO)', 'Store blocks', 'Backend services', 'Checkout customization', 'Integration Hub']
    },
    'oracle-commerce': {
        name: 'Oracle Commerce Cloud',
        aka: 'OCC / ATG',
        icon: '🔴',
        ootb: ['Experience Manager', 'Catalog Management', 'Promotions', 'Search', 'Order Management', 'Agent Console'],
        customAreas: ['Widget development', 'SSE extensions', 'REST API extensions', 'Integration workflows']
    },
    'episerver': {
        name: 'Optimizely (Episerver)',
        aka: 'Optimizely B2C/B2B',
        icon: '🎯',
        ootb: ['CMS', 'Commerce', 'Personalization', 'A/B Testing', 'Search & Navigation', 'PIM'],
        customAreas: ['Custom controllers', 'Scheduled jobs', 'Promotions', 'Payment providers', 'Catalog customization']
    },
    'hybris-sap-cx': {
        name: 'SAP Customer Experience',
        aka: 'SAP CX Suite',
        icon: '💼',
        ootb: ['SAP Commerce', 'SAP Marketing', 'SAP Sales Cloud', 'SAP Service Cloud', 'SAP CDC (Gigya)', 'SAP Emarsys'],
        customAreas: ['Cross-cloud integration', 'Custom workflows', 'Data integration', 'Identity management']
    },
    'other': {
        name: 'Other Platform',
        aka: 'Custom',
        icon: '🔧',
        ootb: ['Tell me about your platform capabilities'],
        customAreas: ['I will help identify customization areas based on your description']
    }
};

const PLATFORM_CATEGORIES = {
    'E-Commerce Platforms': ['sap-commerce', 'sfcc', 'magento', 'commercetools', 'shopify-plus', 'bigcommerce', 'vtex', 'oracle-commerce'],
    'CMS & Experience': ['adobe-aem', 'sitecore', 'episerver'],
    'Enterprise Suites': ['hybris-sap-cx'],
    'Other': ['other']
};

const Message = ({ msg }) => (
    <div className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} mb-4`}>
        <div className={`max-w-[80%]`}>
            {msg.isBot && (
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">BA</div>
                    <span className="text-xs text-slate-400 font-medium tracking-wide">BA Agent</span>
                </div>
            )}
            <div className={`px-4 py-3 rounded-2xl shadow-sm ${msg.isBot ? 'bg-white text-slate-700 rounded-tl-sm border border-slate-100' : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-tr-sm'}`}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</div>
                {msg.options && (
                    <div className="mt-3 flex flex-wrap gap-2">
                        {msg.options.map((opt, i) => (
                            <button key={i} onClick={opt.onClick} className="px-3 py-1.5 bg-slate-50 hover:bg-violet-50 text-violet-600 rounded-full text-xs font-semibold transition-all hover:shadow border border-violet-100">
                                {opt.icon && <span className="mr-1">{opt.icon}</span>}{opt.label}
                            </button>
                        ))}
                    </div>
                )}
                {msg.platformGrid && (
                    <div className="mt-4 space-y-4">
                        {Object.entries(PLATFORM_CATEGORIES).map(([category, platformKeys]) => (
                            <div key={category}>
                                <div className="text-xs font-semibold text-slate-500 mb-2">{category}</div>
                                <div className="flex flex-wrap gap-2">
                                    {platformKeys.map(key => {
                                        const p = PLATFORMS[key];
                                        return (
                                            <button
                                                key={key}
                                                onClick={() => msg.onSelectPlatform(key)}
                                                className="px-3 py-2 bg-slate-50 hover:bg-violet-50 text-slate-700 hover:text-violet-600 rounded-lg text-xs font-medium transition-all hover:shadow border border-slate-200 hover:border-violet-200 flex items-center gap-1.5"
                                            >
                                                <span>{p.icon}</span>
                                                <span>{p.name}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {msg.code && <pre className="mt-3 p-3 bg-slate-900 text-emerald-400 rounded-xl text-xs overflow-x-auto font-mono">{msg.code}</pre>}
            </div>
        </div>
    </div>
);

const Sidebar = ({ ctx, onExport, onReset }) => (
    <div className="w-80 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-5 flex flex-col">
        <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-lg font-bold shadow-lg">BA</div>
            <div>
                <h1 className="font-bold text-lg">BA Agent</h1>
                <p className="text-xs text-slate-400">Platform Implementation</p>
            </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <div className="text-xs text-slate-400 mb-2 font-medium tracking-wide">PLATFORM</div>
                {ctx.platform ? (
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">{PLATFORMS[ctx.platform]?.icon}</span>
                        <div>
                            <div className="font-semibold">{PLATFORMS[ctx.platform]?.name}</div>
                            {PLATFORMS[ctx.platform]?.aka && (
                                <div className="text-xs text-slate-400">{PLATFORMS[ctx.platform]?.aka}</div>
                            )}
                        </div>
                    </div>
                ) : <span className="text-slate-500 text-sm">Not selected yet</span>}
            </div>

            {ctx.projectType && (
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="text-xs text-slate-400 mb-1 font-medium tracking-wide">PROJECT TYPE</div>
                    <div className="font-semibold">{ctx.projectType}</div>
                    {ctx.domain && <div className="text-xs text-slate-400 mt-1">{ctx.domain}</div>}
                </div>
            )}

            {ctx.features.length > 0 && (
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="text-xs text-slate-400 mb-2 font-medium tracking-wide">FEATURES ({ctx.features.length})</div>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                        {ctx.features.map((f, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>{f}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {ctx.stories.length > 0 && (
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="text-xs text-slate-400 mb-2 font-medium tracking-wide">STORIES ({ctx.stories.length})</div>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                        {ctx.stories.map((s, i) => <div key={i} className="text-xs text-slate-300 truncate">{s.title}</div>)}
                    </div>
                </div>
            )}
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-700">
            <div className="text-xs text-slate-400 mb-2 font-medium tracking-wide">EXPORTS</div>
            <button
                onClick={() => onExport('jira')}
                className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
            >
                <span>📥</span> Jira CSV
            </button>
            <button
                onClick={() => onExport('azure')}
                className="w-full px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
                <span>📥</span> Azure DevOps
            </button>
            <button
                onClick={() => onExport('figma')}
                className="w-full px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-500/20"
            >
                <span>🎨</span> Figma Specs
            </button>
            <button
                onClick={() => onExport('json')}
                className="w-full px-4 py-2.5 bg-slate-600 hover:bg-slate-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
            >
                <span>📄</span> JSON Export
            </button>
            <button
                onClick={onReset}
                className="w-full px-4 py-2.5 bg-slate-700 hover:bg-slate-600 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 mt-4"
            >
                <span>🔄</span> New Project
            </button>
        </div>
    </div>
);

export default function BAAgentChat() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [ctx, setCtx] = useState({
        platform: null,
        platformName: null,
        projectType: null,
        domain: null,
        features: [],
        stories: [],
        customPlatformInfo: null
    });
    const [isTyping, setIsTyping] = useState(false);
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const showWelcome = () => {
        setMessages([{
            text: `👋 Hello! I'm your BA Agent for platform implementations.

I help capture requirements, write user stories, create UX specifications, and export to Jira/Azure DevOps for e-commerce and CMS projects.

**You can either:**
• Select a platform below to start a structured project
• Or just ask me anything directly!

Which platform are you implementing?`,
            isBot: true,
            platformGrid: true,
            onSelectPlatform: selectPlatform
        }]);
    };

    useEffect(() => {
        showWelcome();
    }, []);

    const add = (text, isBot = false, extras = {}) => {
        setMessages(m => [...m, { text, isBot, ...extras }]);
    };

    const addWithDelay = (text, isBot = true, extras = {}, delay = 500) => {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            add(text, isBot, extras);
        }, delay);
    };

    const selectPlatform = (key) => {
        const p = PLATFORMS[key];
        setCtx(c => ({ ...c, platform: key, platformName: p.name }));
        add(`${p.icon} ${p.name}`, false);

        if (key === 'other') {
            addWithDelay(
                `No problem! I can work with any platform.

Please tell me about your platform:
• What is the platform name?
• Is it a CMS, e-commerce, or both?
• What are its main capabilities?

Or just describe your project and we'll figure it out together!`,
                true
            );
        } else {
            addWithDelay(
                `Excellent! **${p.name}** ${p.aka ? `(${p.aka})` : ''} is a powerful choice.

**OOTB Capabilities I'll consider:**
${p.ootb.map(o => `• ${o}`).join('\n')}

**Common Customization Areas:**
${p.customAreas.map(c => `• ${c}`).join('\n')}

What type of implementation is this?`,
                true,
                {
                    options: [
                        { label: '🆕 Greenfield (New Build)', onClick: () => selectType('Greenfield') },
                        { label: '🔄 Migration', onClick: () => selectType('Migration') },
                        { label: '⬆️ Upgrade', onClick: () => selectType('Upgrade') },
                        { label: '➕ Enhancement', onClick: () => selectType('Enhancement') },
                        { label: '🔍 Discovery/Assessment', onClick: () => selectType('Discovery') }
                    ]
                }
            );
        }
    };

    const selectType = (type) => {
        setCtx(c => ({ ...c, projectType: type }));
        add(type, false);

        addWithDelay(
            `Got it - **${type}** project.

What's the business domain?`,
            true,
            {
                options: [
                    { label: '🛍️ B2C Retail', onClick: () => selectDomain('B2C Retail') },
                    { label: '🏭 B2B Commerce', onClick: () => selectDomain('B2B Commerce') },
                    { label: '🏪 Marketplace', onClick: () => selectDomain('Marketplace') },
                    { label: '📱 D2C Brand', onClick: () => selectDomain('D2C Brand') },
                    { label: '🏢 Enterprise Portal', onClick: () => selectDomain('Enterprise Portal') },
                    { label: '📰 Content/Publishing', onClick: () => selectDomain('Content/Publishing') },
                    { label: '🔧 Other', onClick: () => selectDomain('Other') }
                ]
            }
        );
    };

    const selectDomain = (domain) => {
        setCtx(c => ({ ...c, domain }));
        add(domain, false);

        addWithDelay(
            `✅ **Project Setup Complete!**

**Summary:**
• Platform: ${PLATFORMS[ctx.platform]?.name}
• Type: ${ctx.projectType}
• Domain: ${domain}

Now I'm ready to help you! You can:

• **Describe a feature** you need (e.g., "Product comparison functionality")
• **Ask questions** about the platform capabilities
• **Use commands** like /story, /ux, /gap-analysis

What would you like to work on first?`,
            true
        );
    };

    const genStories = (feature) => {
        const platformName = PLATFORMS[ctx.platform]?.name || 'the platform';
        const stories = [
            {
                title: `[${feature}] Core functionality implementation`,
                desc: `AS A customer\nI WANT to use ${feature.toLowerCase()}\nSO THAT I can achieve my goal efficiently`,
                ac: `GIVEN I am on the relevant page\nWHEN I interact with ${feature.toLowerCase()}\nTHEN the expected behavior occurs`
            },
            {
                title: `[${feature}] Error handling and validation`,
                desc: `AS A customer\nI WANT clear feedback when something goes wrong\nSO THAT I know how to recover`,
                ac: `GIVEN an error condition occurs\nWHEN the system detects the error\nTHEN a user-friendly message is displayed`
            },
            {
                title: `[${feature}] Mobile responsive experience`,
                desc: `AS A mobile user\nI WANT the feature to work well on my device\nSO THAT I have a seamless experience`,
                ac: `GIVEN I am on a mobile device\nWHEN I use ${feature.toLowerCase()}\nTHEN all functionality is accessible and usable`
            },
            {
                title: `[${feature}] Performance optimization`,
                desc: `AS A customer\nI WANT fast load times\nSO THAT I don't abandon my task`,
                ac: `GIVEN I trigger ${feature.toLowerCase()}\nWHEN the system responds\nTHEN the response time is under 2 seconds`
            },
            {
                title: `[${feature}] Analytics tracking`,
                desc: `AS A business stakeholder\nI WANT to track usage of this feature\nSO THAT I can measure its effectiveness`,
                ac: `GIVEN the feature is used\nWHEN a trackable event occurs\nTHEN analytics data is captured`
            }
        ];

        setCtx(c => ({
            ...c,
            stories: [...c.stories, ...stories],
            features: c.features.includes(feature) ? c.features : [...c.features, feature]
        }));

        add(`📝 Generated **${stories.length} user stories** for **${feature}**:

${stories.map((s, i) => `**${i + 1}. ${s.title}**
${s.desc}

*Acceptance Criteria:*
\`\`\`
${s.ac}
\`\`\``).join('\n\n---\n\n')}

${ctx.platform ? `\n**Platform Note (${platformName}):** Consider OOTB capabilities before custom development.` : ''}`,
            true,
            {
                options: [
                    { label: '✏️ Refine stories', onClick: () => add('Which story would you like to refine? Tell me the number and what changes you need.', true) },
                    { label: '🎨 Generate UX Spec', onClick: () => genUX(feature) },
                    { label: '📥 Export to Jira', onClick: () => handleExport('jira') },
                    { label: '➕ Add more stories', onClick: () => add('What additional scenarios should we cover for this feature?', true) }
                ]
            }
        );
    };

    const genUX = (feature) => {
        const platformName = PLATFORMS[ctx.platform]?.name || 'your platform';

        add(`🎨 **UX Specification: ${feature}**

## Layout & Grid
• **Grid:** 12-column, 24px gutter
• **Max Width:** 1440px (desktop)
• **Breakpoints:** 
  - Desktop: ≥1024px
  - Tablet: 768-1023px  
  - Mobile: <768px

## Page Sections

### 1. Header Area
• Breadcrumb navigation
• Page title with context
• Primary action buttons (right-aligned)

### 2. Main Content
• Primary feature component
• Supporting information panels
• Related content sections

### 3. Interactive Elements
| Element | States |
|---------|--------|
| Buttons | Default, Hover, Active, Disabled, Loading |
| Inputs | Empty, Filled, Focus, Error, Disabled |
| Cards | Default, Hover, Selected, Expanded |

## Interactions

### User Flows
1. Entry point → Feature discovery
2. Interaction → Feedback
3. Completion → Confirmation

### Micro-interactions
• Button hover: Scale 1.02, shadow increase
• Loading: Skeleton screens or spinners
• Success: Checkmark animation
• Error: Shake + red highlight

## Accessibility (WCAG 2.1 AA)

### Requirements
- [ ] Keyboard navigation (Tab, Enter, Escape)
- [ ] Focus indicators (visible ring)
- [ ] Screen reader support (ARIA labels)
- [ ] Color contrast 4.5:1 minimum
- [ ] Touch targets 44x44px minimum
- [ ] Reduced motion support

### ARIA Labels
\`\`\`
aria-label="[Descriptive action]"
aria-expanded="true|false"
aria-live="polite" (for dynamic content)
\`\`\`

## Platform Considerations (${platformName})
• Use platform component library where available
• Follow existing design patterns
• Consider CMS authoring experience
• Ensure compatibility with existing themes`,
            true,
            {
                options: [
                    { label: '🎨 Export Figma Spec', onClick: () => handleExport('figma') },
                    { label: '📋 Add wireframe details', onClick: () => add('Which section needs wireframe-level detail? I can describe specific layouts and component placements.', true) },
                    { label: '♿ Expand accessibility', onClick: () => genAccessibility(feature) },
                    { label: '📱 Mobile-specific spec', onClick: () => genMobileSpec(feature) }
                ]
            }
        );
    };

    const genAccessibility = (feature) => {
        add(`♿ **Accessibility Deep-Dive: ${feature}**

## WCAG 2.1 AA Compliance Checklist

### Perceivable
- [ ] **1.1.1** Non-text content has text alternatives
- [ ] **1.3.1** Info and relationships are programmatically determinable
- [ ] **1.4.1** Color is not the only visual means of conveying info
- [ ] **1.4.3** Contrast ratio at least 4.5:1 (text)
- [ ] **1.4.11** Contrast ratio at least 3:1 (UI components)

### Operable
- [ ] **2.1.1** All functionality available via keyboard
- [ ] **2.1.2** No keyboard traps
- [ ] **2.4.3** Focus order is logical
- [ ] **2.4.7** Focus is visible
- [ ] **2.5.5** Touch target size at least 44x44px

### Understandable
- [ ] **3.1.1** Page language is identified
- [ ] **3.2.1** No unexpected context changes on focus
- [ ] **3.3.1** Input errors are identified
- [ ] **3.3.2** Labels or instructions are provided

### Robust
- [ ] **4.1.1** Valid HTML markup
- [ ] **4.1.2** Name, role, value for UI components

## Keyboard Navigation Map
\`\`\`
Tab        → Move to next interactive element
Shift+Tab  → Move to previous element
Enter      → Activate button/link
Space      → Toggle checkbox/button
Escape     → Close modal/dropdown
Arrow keys → Navigate within component
\`\`\`

## Screen Reader Announcements
| Action | Announcement |
|--------|--------------|
| Page load | "[Page title] loaded" |
| Error | "Error: [description]" |
| Success | "[Action] completed successfully" |
| Loading | "Loading, please wait" |

## Testing Requirements
1. Keyboard-only navigation test
2. Screen reader testing (NVDA, VoiceOver)
3. Color contrast analyzer
4. Automated tools (axe, WAVE)`,
            true
        );
    };

    const genMobileSpec = (feature) => {
        add(`📱 **Mobile Specification: ${feature}**

## Responsive Breakpoints
| Breakpoint | Width | Columns | Margin |
|------------|-------|---------|--------|
| Mobile S | 320px | 4 | 16px |
| Mobile M | 375px | 4 | 16px |
| Mobile L | 425px | 4 | 16px |
| Tablet | 768px | 8 | 24px |

## Touch Interactions
• **Tap:** Primary action (44x44px min target)
• **Swipe:** Navigate carousels, dismiss modals
• **Long press:** Secondary actions, context menus
• **Pinch:** Zoom images (where applicable)

## Mobile-Specific Patterns

### Navigation
• Hamburger menu for main nav
• Bottom tab bar for primary actions
• Sticky CTAs for conversion actions

### Forms
• Full-width inputs
• Native keyboards (email, number, tel)
• Inline validation
• Smart defaults and autofill

### Content
• Single column layout
• Collapsible sections
• Progressive disclosure
• Thumb-zone optimization

## Performance Targets
| Metric | Target |
|--------|--------|
| First Contentful Paint | <1.8s |
| Largest Contentful Paint | <2.5s |
| Time to Interactive | <3.8s |
| Cumulative Layout Shift | <0.1 |

## Gesture Specifications
\`\`\`
Swipe threshold: 50px
Swipe velocity: 0.3px/ms
Long press duration: 500ms
Double tap interval: 300ms
\`\`\``,
            true
        );
    };

    const handleExport = (type) => {
        const storyCount = ctx.stories.length || 3;

        if (type === 'jira') {
            add(`📥 **Jira CSV Export**

Your export is ready with **${storyCount} stories**.

**CSV Preview:**
\`\`\`csv
Summary,Issue Type,Description,Priority,Labels,Acceptance Criteria
"[Feature] Core functionality",Story,"AS A customer...",Medium,"feature;mvp","GIVEN... WHEN... THEN..."
"[Feature] Error handling",Story,"AS A customer...",Medium,"feature;ux","GIVEN... WHEN... THEN..."
\`\`\`

**Import Instructions:**
1. Go to Jira → Project Settings → External System Import
2. Select CSV
3. Upload the file
4. Map fields: Summary, Issue Type, Description, Priority, Labels
5. Import

Click the **Jira CSV** button in the sidebar to download.`,
                true
            );
        } else if (type === 'azure') {
            add(`📥 **Azure DevOps Export**

Your export is ready with **${storyCount} work items**.

**JSON Preview:**
\`\`\`json
{
  "workItems": [
    {
      "type": "User Story",
      "title": "[Feature] Core functionality",
      "description": "AS A customer...",
      "acceptanceCriteria": "GIVEN... WHEN... THEN...",
      "priority": 2,
      "tags": "feature;mvp"
    }
  ]
}
\`\`\`

**Import Options:**
• CSV import via Boards → Work Items
• REST API for automation
• Excel add-in for bulk updates`,
                true
            );
        } else if (type === 'figma') {
            add(`🎨 **Figma Spec Export**

Your design specification is ready.

**Includes:**
• Page structure JSON
• Component definitions with states
• Design tokens (colors, spacing, typography)
• Interaction specifications
• Accessibility requirements

**Usage:**
1. Share JSON with your designer
2. Use as reference for Figma frames
3. Import tokens via Figma Tokens plugin

**Design Token Preview:**
\`\`\`json
{
  "colors": {
    "primary": "#6366f1",
    "secondary": "#8b5cf6"
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px"
  }
}
\`\`\``,
                true
            );
        } else if (type === 'json') {
            add(`📄 **JSON Export**

**Complete Project Export:**
\`\`\`json
{
  "project": {
    "platform": "${ctx.platform || 'not specified'}",
    "type": "${ctx.projectType || 'not specified'}",
    "domain": "${ctx.domain || 'not specified'}"
  },
  "features": ${JSON.stringify(ctx.features)},
  "stories": [
    // ${storyCount} stories
  ],
  "exportDate": "${new Date().toISOString()}"
}
\`\`\`

This JSON can be used for:
• API integration
• Custom import scripts
• Backup and restore
• Cross-tool migration`,
                true
            );
        }
    };

    const handleGenericQuery = (query) => {
        const lowerQuery = query.toLowerCase();

        // Check for platform-related questions
        if (lowerQuery.includes('compare') && lowerQuery.includes('platform')) {
            add(`Great question! Here's a comparison of popular platforms:

| Platform | Best For | Headless | B2B Support |
|----------|----------|----------|-------------|
| SAP Commerce | Large enterprise, complex B2B | ✅ Spartacus | ⭐⭐⭐ |
| SFCC | Fashion, retail, quick launch | ✅ SCAPI | ⭐ |
| Adobe Commerce | Mid-market, flexibility | ✅ PWA Studio | ⭐⭐ |
| commercetools | API-first, microservices | ⭐⭐⭐ Native | ⭐⭐ |
| Shopify Plus | D2C, fast time-to-market | ✅ Storefront API | ⭐ |

Would you like me to go deeper on any specific platforms?`,
                true,
                {
                    options: [
                        { label: '🏢 SAP Commerce details', onClick: () => selectPlatform('sap-commerce') },
                        { label: '☁️ SFCC details', onClick: () => selectPlatform('sfcc') },
                        { label: '⚡ commercetools details', onClick: () => selectPlatform('commercetools') }
                    ]
                }
            );
        }
        // Check for help/command queries
        else if (lowerQuery.includes('help') || lowerQuery.includes('command') || lowerQuery.includes('what can you do')) {
            showHelp();
        }
        // Gap analysis request
        else if (lowerQuery.includes('gap') || lowerQuery.includes('ootb') || lowerQuery.includes('out of the box')) {
            if (ctx.platform) {
                const p = PLATFORMS[ctx.platform];
                add(`📊 **Gap Analysis Framework for ${p.name}**

## OOTB Capabilities (Use As-Is)
${p.ootb.map(o => `✅ ${o}`).join('\n')}

## Typical Customization Areas
${p.customAreas.map(c => `🔧 ${c}`).join('\n')}

## Assessment Questions
1. Does the OOTB feature meet 80% of requirements?
2. What is the customization complexity (Low/Medium/High)?
3. Will customization impact future upgrades?
4. Is there a partner/ISV solution available?

Would you like me to assess a specific feature?`,
                    true
                );
            } else {
                add(`To provide a gap analysis, I need to know which platform you're using. Please select a platform or tell me which one you're working with.`,
                    true,
                    { platformGrid: true, onSelectPlatform: selectPlatform }
                );
            }
        }
        // Default: treat as a feature request
        else {
            const feature = query.length > 50 ? query.substring(0, 50) + '...' : query;
            setCtx(c => ({
                ...c,
                features: c.features.includes(feature) ? c.features : [...c.features, feature]
            }));

            add(`I'll help you with **"${query}"**.

Let me understand this better:

1. **What problem does this solve** for your users/business?
2. **Who are the primary users** of this feature?
3. **What does success look like** - how will you measure it?

Or I can jump straight to deliverables:`,
                true,
                {
                    options: [
                        { label: '📝 Generate user stories', onClick: () => genStories(feature) },
                        { label: '🎨 Create UX specification', onClick: () => genUX(feature) },
                        { label: '❓ Interview me first', onClick: () => startInterview(feature) },
                        { label: '📊 Gap analysis', onClick: () => add(`Let's analyze if this can be done OOTB. What platform are you using?`, true, { platformGrid: true, onSelectPlatform: selectPlatform }) }
                    ]
                }
            );
        }
    };

    const startInterview = (feature) => {
        add(`Let's dive deeper into **${feature}**.

**Question 1 of 5: Business Context**

What is the primary business problem this feature solves? 

For example:
• "Customers can't easily compare products, leading to decision paralysis"
• "Our checkout abandonment rate is 70% on mobile"
• "Content editors spend too much time on manual tasks"`,
            true
        );
    };

    const showHelp = () => {
        add(`📚 **BA Agent Commands & Capabilities**

## Commands
| Command | Description |
|---------|-------------|
| \`/story [feature]\` | Generate user stories |
| \`/ux [feature]\` | Create UX specification |
| \`/gap\` | Platform gap analysis |
| \`/export\` | Export options |
| \`/summary\` | Project summary |
| \`/reset\` | Start new project |
| \`/help\` | Show this help |

## What I Can Do
• **Requirements Capture** - Interview you about features
• **User Stories** - Generate stories with acceptance criteria
• **UX Specs** - Wireframe descriptions, interactions, accessibility
• **Gap Analysis** - OOTB vs custom assessment
• **Export** - Jira CSV, Azure DevOps, Figma specs, JSON

## Tips
• You can ask questions in natural language
• Select a platform for platform-specific insights
• Use the sidebar buttons for quick exports

What would you like to do?`,
            true
        );
    };

    const handleReset = () => {
        setCtx({
            platform: null,
            platformName: null,
            projectType: null,
            domain: null,
            features: [],
            stories: [],
            customPlatformInfo: null
        });
        showWelcome();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const txt = input.trim();
        add(txt, false);
        setInput('');

        // Handle commands
        if (txt.startsWith('/')) {
            const cmd = txt.toLowerCase();
            if (cmd === '/help') showHelp();
            else if (cmd === '/reset') handleReset();
            else if (cmd === '/summary') {
                add(`📋 **Project Summary**

• **Platform:** ${PLATFORMS[ctx.platform]?.name || 'Not selected'}
• **Project Type:** ${ctx.projectType || 'Not specified'}
• **Domain:** ${ctx.domain || 'Not specified'}
• **Features Captured:** ${ctx.features.length}
• **Stories Written:** ${ctx.stories.length}

${ctx.features.length > 0 ? `**Features:**\n${ctx.features.map(f => `• ${f}`).join('\n')}` : ''}`,
                    true
                );
            }
            else if (cmd.startsWith('/story')) {
                const feature = txt.replace('/story', '').trim() || 'Feature';
                genStories(feature);
            }
            else if (cmd.startsWith('/ux')) {
                const feature = txt.replace('/ux', '').trim() || 'Feature';
                genUX(feature);
            }
            else if (cmd === '/gap') {
                handleGenericQuery('gap analysis');
            }
            else if (cmd === '/export') {
                add('What format would you like to export?', true, {
                    options: [
                        { label: '📥 Jira CSV', onClick: () => handleExport('jira') },
                        { label: '📥 Azure DevOps', onClick: () => handleExport('azure') },
                        { label: '🎨 Figma Specs', onClick: () => handleExport('figma') },
                        { label: '📄 JSON', onClick: () => handleExport('json') }
                    ]
                });
            }
            else {
                add(`Unknown command: ${txt}\n\nType /help to see available commands.`, true);
            }
            return;
        }

        // Handle natural language input
        setTimeout(() => {
            handleGenericQuery(txt);
        }, 300);
    };

    return (
        <div className="flex h-screen bg-slate-100" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
            <Sidebar ctx={ctx} onExport={handleExport} onReset={handleReset} />

            <div className="flex-1 flex flex-col">
                {/* Header */}
                <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
                    <div>
                        <h1 className="font-semibold text-slate-800">BA Agent Chat</h1>
                        <p className="text-xs text-slate-500">
                            {ctx.platform ? `${PLATFORMS[ctx.platform]?.name} • ${ctx.projectType || 'Setup in progress'}` : 'Ready to help with your platform implementation'}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">Type /help for commands</span>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-slate-50 to-slate-100">
                    {messages.map((m, i) => <Message key={i} msg={m} />)}
                    {isTyping && (
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold">BA</div>
                            <span className="animate-pulse">Thinking...</span>
                        </div>
                    )}
                    <div ref={endRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-200">
                    <div className="flex gap-3 max-w-4xl mx-auto">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Describe a feature, ask a question, or type /help for commands..."
                            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-violet-500/30 transition-all hover:scale-105"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
