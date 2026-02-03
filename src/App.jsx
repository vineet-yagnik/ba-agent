import React, { useState, useRef, useEffect } from 'react';

const PLATFORMS = {
    'sap-commerce': { name: 'SAP Commerce Cloud', icon: '🏢', ootb: ['Product Management', 'Order Management', 'Promotions', 'Search', 'B2B/B2C Accelerators'] },
    'adobe-aem': { name: 'Adobe Experience Manager', icon: '🎨', ootb: ['Sites', 'Assets', 'Forms', 'Headless CMS', 'Experience Fragments'] },
    'sitecore': { name: 'Sitecore XP/XM', icon: '🔮', ootb: ['Experience Editor', 'Personalization', 'Analytics', 'Forms', 'Headless'] },
    'sfcc': { name: 'Salesforce Commerce', icon: '☁️', ootb: ['SFRA', 'Business Manager', 'Einstein AI', 'Page Designer'] },
    'magento': { name: 'Adobe Commerce', icon: '🛒', ootb: ['Page Builder', 'Inventory', 'B2B Module', 'PWA Studio'] }
};

const Message = ({ msg }) => (
    <div className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} mb-4`}>
        <div className={`max-w-[75%] ${msg.isBot ? '' : ''}`}>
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
                {msg.code && <pre className="mt-3 p-3 bg-slate-900 text-emerald-400 rounded-xl text-xs overflow-x-auto font-mono">{msg.code}</pre>}
            </div>
        </div>
    </div>
);

const Sidebar = ({ ctx }) => (
    <div className="w-80 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-5 flex flex-col">
        <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-lg font-bold shadow-lg">BA</div>
            <div>
                <h1 className="font-bold text-lg">BA Agent</h1>
                <p className="text-xs text-slate-400">Platform Implementation</p>
            </div>
        </div>

        <div className="flex-1 space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <div className="text-xs text-slate-400 mb-2 font-medium tracking-wide">PLATFORM</div>
                {ctx.platform ? (
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">{PLATFORMS[ctx.platform]?.icon}</span>
                        <span className="font-semibold">{PLATFORMS[ctx.platform]?.name}</span>
                    </div>
                ) : <span className="text-slate-500 text-sm">Not selected</span>}
            </div>

            {ctx.projectType && (
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="text-xs text-slate-400 mb-1 font-medium tracking-wide">PROJECT TYPE</div>
                    <div className="font-semibold">{ctx.projectType}</div>
                </div>
            )}

            {ctx.features.length > 0 && (
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="text-xs text-slate-400 mb-2 font-medium tracking-wide">FEATURES ({ctx.features.length})</div>
                    <div className="space-y-1">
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
            <button className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
                <span>📥</span> Jira CSV
            </button>
            <button className="w-full px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20">
                <span>📥</span> Azure DevOps
            </button>
            <button className="w-full px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-500/20">
                <span>🎨</span> Figma Specs
            </button>
        </div>
    </div>
);

export default function BAAgentChat() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [ctx, setCtx] = useState({ platform: null, projectType: null, features: [], stories: [] });
    const endRef = useRef(null);

    useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    useEffect(() => {
        setMessages([{
            text: `👋 Hello! I'm your BA Agent for platform implementations.\n\nI help capture requirements, write user stories, and create specifications for e-commerce and CMS projects.\n\nLet's set up your project. Which platform are we implementing?`,
            isBot: true,
            options: Object.entries(PLATFORMS).map(([key, p]) => ({ icon: p.icon, label: p.name, onClick: () => selectPlatform(key) }))
        }]);
    }, []);

    const add = (text, isBot = false, extras = {}) => setMessages(m => [...m, { text, isBot, ...extras }]);

    const selectPlatform = (key) => {
        const p = PLATFORMS[key];
        setCtx(c => ({ ...c, platform: key }));
        add(`${p.icon} ${p.name}`, false);
        setTimeout(() => add(`Excellent! ${p.name} provides:\n${p.ootb.map(o => `• ${o}`).join('\n')}\n\nWhat type of implementation is this?`, true, {
            options: [
                { label: '🆕 Greenfield', onClick: () => selectType('Greenfield') },
                { label: '🔄 Migration', onClick: () => selectType('Migration') },
                { label: '⬆️ Upgrade', onClick: () => selectType('Upgrade') },
                { label: '➕ Enhancement', onClick: () => selectType('Enhancement') }
            ]
        }), 400);
    };

    const selectType = (type) => {
        setCtx(c => ({ ...c, projectType: type }));
        add(type, false);
        setTimeout(() => add(`✅ Project setup complete!\n\n• Platform: ${PLATFORMS[ctx.platform]?.name}\n• Type: ${type}\n\nNow describe a feature you need, or type /help for commands.`, true), 400);
    };

    const genStories = (feature) => {
        const stories = [
            { title: `[${feature}] Core functionality`, desc: `AS A user\nI WANT ${feature.toLowerCase()}\nSO THAT I can accomplish my goal` },
            { title: `[${feature}] Error handling`, desc: `AS A user\nI WANT clear error messages\nSO THAT I know how to recover` },
            { title: `[${feature}] Mobile experience`, desc: `AS A mobile user\nI WANT responsive design\nSO THAT I can use this on any device` }
        ];
        setCtx(c => ({ ...c, stories: [...c.stories, ...stories], features: [...c.features, feature] }));
        add(`📝 Generated ${stories.length} stories for **${feature}**:\n\n${stories.map((s, i) => `**${i + 1}. ${s.title}**\n${s.desc}`).join('\n\n')}`, true, {
            options: [
                { label: '✏️ Refine', onClick: () => add('Which story should I refine?', true) },
                { label: '🎨 UX Spec', onClick: () => genUX(feature) },
                { label: '📥 Export', onClick: () => showExport() }
            ]
        });
    };

    const genUX = (feature) => {
        add(`🎨 **UX Specification: ${feature}**\n\n**Layout:** 12-column grid, 24px gutter\n**Breakpoints:** Desktop (1024+), Tablet (768-1023), Mobile (<768)\n\n**Components:**\n• Header with breadcrumb and actions\n• Main content area\n• Interactive elements with states (default/hover/active/disabled)\n\n**Accessibility (WCAG AA):**\n• Keyboard navigation\n• Screen reader support\n• 4.5:1 contrast ratio\n• Focus indicators`, true, {
            options: [
                { label: '🎨 Export Figma', onClick: () => showExport() },
                { label: '📋 More detail', onClick: () => add('Which section needs more detail?', true) }
            ]
        });
    };

    const showExport = () => {
        add(`📥 **Export Ready!**\n\nYour deliverables are ready for export:\n• **Jira CSV** - ${ctx.stories.length} stories\n• **Azure DevOps JSON** - Full work items\n• **Figma Specs** - UX specifications\n\nUse the export buttons in the sidebar.`, true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        const txt = input.trim();
        add(txt, false);
        setInput('');

        if (txt.startsWith('/')) {
            if (txt === '/help') add('**Commands:**\n/story [feature] - Generate stories\n/ux [feature] - UX specification\n/export - Show export options\n/summary - Project summary', true);
            else if (txt.startsWith('/story')) genStories(txt.replace('/story', '').trim() || 'Feature');
            else if (txt.startsWith('/ux')) genUX(txt.replace('/ux', '').trim() || 'Feature');
            else if (txt === '/export') showExport();
            else if (txt === '/summary') add(`**Summary:**\n• Platform: ${PLATFORMS[ctx.platform]?.name || 'N/A'}\n• Type: ${ctx.projectType || 'N/A'}\n• Features: ${ctx.features.length}\n• Stories: ${ctx.stories.length}`, true);
            return;
        }

        setTimeout(() => {
            if (ctx.platform && ctx.projectType) {
                add(`I'll help you with "${txt}". Let me ask:\n\n1. What business problem does this solve?\n2. Who are the primary users?\n3. What are the key success metrics?`, true, {
                    options: [
                        { label: '📝 Generate stories', onClick: () => genStories(txt) },
                        { label: '🎨 Create UX spec', onClick: () => genUX(txt) }
                    ]
                });
            } else {
                add('Please complete project setup first by selecting a platform.', true);
            }
        }, 500);
    };

    return (
        <div className="flex h-screen bg-slate-100" style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
            <Sidebar ctx={ctx} />
            <div className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-slate-50 to-slate-100">
                    {messages.map((m, i) => <Message key={i} msg={m} />)}
                    <div ref={endRef} />
                </div>
                <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-200">
                    <div className="flex gap-3 max-w-4xl mx-auto">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Describe a feature, ask a question, or type /help..."
                            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                        />
                        <button type="submit" className="px-6 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-violet-500/30 transition-all">
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
