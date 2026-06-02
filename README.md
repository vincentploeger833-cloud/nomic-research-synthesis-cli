# 🧠 Nomic Research Synthesis CLI

An intelligent, interactive command-line framework for synthesizing research across multiple datasets, tracking variables, and generating coherent insights from complex information.

## 🎯 Purpose

Never lose your research context again. This CLI framework helps you:

✅ **Aggregate multiple data sources** (dissertations, translations, events, reports)  
✅ **Discover patterns and connections** across complex datasets  
✅ **Maintain research context** through organized threads and sessions  
✅ **Track variables** and their cumulative effects  
✅ **Generate synthesized reports** from interconnected findings  
✅ **Visualize relationships** with interactive knowledge graphs  

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn
- Nomic AI API key ([get one here](https://atlas.nomic.ai/))

### Installation

```bash
git clone https://github.com/vincentploeger833-cloud/nomic-research-synthesis-cli.git
cd nomic-research-synthesis-cli

npm install
cp .env.example .env

# Edit .env and add your Nomic API key
nano .env

npm run build
npm start
```

### First Run

```bash
npm run dev
```

This launches the interactive CLI. Type `/` to open the command palette.

## 📋 Core Concepts

### Research Threads
Organize your research into focused threads. Each thread tracks:
- **Variables**: Key factors affecting your research
- **Sources**: Referenced dissertations, translations, events
- **Connections**: How this thread relates to others
- **Notes**: Running observations and insights

### Variables
Track meaningful factors in your research:
- High/Medium/Low impact indicators
- Related concepts and observations
- Cumulative effects across threads

### Knowledge Graph
Automatic relationship mapping shows:
- How concepts interconnect
- Which sources support/contradict each other
- Patterns emerging across datasets
- Data provenance and connections

## 🎮 Command Palette

Type `/` to open the interactive menu:

```
Search
├─ search          Search all datasets
├─ advanced        Advanced semantic search
├─ filter          Filter results

Manage Threads
├─ create-thread   Start new research thread
├─ list-threads    View all threads
├─ switch-thread   Change active thread
├─ thread-info     Inspect thread details

Analyze
├─ analyze         Detect patterns in thread
├─ variables       View/track variables
├─ relate          Find connections
├─ graph           Visualize knowledge graph

Workspace
├─ history         View research history
├─ breadcrumb      Show navigation path
├─ save            Save current session
├─ load            Load saved session
├─ context         Show current context

Report
├─ report          Generate synthesis report
├─ export          Export findings
├─ summary         Quick summary

Help
├─ help            Show documentation
├─ tutorial        Interactive guide
├─ settings        Configuration
```

## 📊 Datasets

The framework works with:

1. **Dissertations** - Full-text social science dissertations with metadata
2. **Translations** - Korean-English translation pairs from social science domain
3. **Events** - Research events, findings, and milestone dates
4. **Custom** - Add your own data sources

## 🔧 Configuration

Edit `.env` to customize:

```bash
# API
NOMIC_API_KEY=your_key_here

# Paths
DISSERTATIONS_PATH=./data/dissertations.json
TRANSLATIONS_PATH=./data/translations.json
EVENTS_PATH=./data/events.json
WORKSPACE_DIR=./workspace

# Behavior
MAX_RESULTS=50
BATCH_SIZE=100
LOG_LEVEL=info
DEBUG=false
```

## 📁 Project Structure

```
src/
├── core/              # CLI engine & context management
├── commands/          # Command implementations
├── services/          # Data services & API integration
├── utils/             # Helpers (logger, parser, formatter)
└── types/             # TypeScript definitions

workspace/
├── sessions/          # Saved research sessions
├── threads/           # Active research threads
└── reports/           # Generated reports
```

## 🔍 Usage Examples

### Search across all datasets
```
> / search
> Enter query: "social science translation methodology"
```

### Create and manage research threads
```
> / create-thread
> Title: "Translation patterns in academic discourse"
> Description: "Analyzing how concepts translate across languages"
```

### Track research variables
```
> / variables
> Add variable: "Translation equivalence"
> Impact: high
> Related concepts: terminology, semantics, pragmatics
```

### Generate synthesis report
```
> / report
> Select threads to include
> Report title: "Cross-linguistic analysis of social science"
> Export as: PDF | JSON | Markdown
```

## 🤝 Integrations

### Nomic AI
- Semantic search via embeddings
- Knowledge graph visualization
- Interactive data exploration

### Your Data
- Import dissertations
- Load translations
- Add custom events/reports
- Connect external sources

## 📈 Workflow Example

```
1. Load datasets
   ↓
2. Create research thread
   ↓
3. Search for relevant sources
   ↓
4. Add sources to thread
   ↓
5. Identify variables & patterns
   ↓
6. Create connections between threads
   ↓
7. Analyze cumulative effects
   ↓
8. Generate synthesis report
```

## 🛠️ Development

### Run in development mode
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Run tests
```bash
npm test
```

### Debug mode
```bash
DEBUG=true npm run dev
```

## 📚 Documentation

- [Type Definitions](./src/types/index.ts) - Data structures
- [Commands](./src/commands/) - Available commands
- [Services](./src/services/) - API integrations
- [Utils](./src/utils/) - Helper functions

## 🎓 Tutorials

See `TUTORIAL.md` for:
- Step-by-step walkthrough
- Advanced techniques
- Best practices
- Troubleshooting

## 🤝 Contributing

Contributions welcome! See `CONTRIBUTING.md` for guidelines.

## 📝 License

MIT - See LICENSE file

## 🙋 Support

- **Issues**: [GitHub Issues](https://github.com/vincentploeger833-cloud/nomic-research-synthesis-cli/issues)
- **Discussions**: [GitHub Discussions](https://github.com/vincentploeger833-cloud/nomic-research-synthesis-cli/discussions)
- **Docs**: [Full Documentation](./docs/)

---

**Built with ❤️ for research synthesis and knowledge management**