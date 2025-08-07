# 📊 Storylytics – Narrative Generator for Data Insights

> **The ChatGPT of Business Reports** - Transform raw dashboards into engaging narratives that stakeholders actually want to read.

## 🎯 Overview

Storylytics is an AI-powered platform that converts raw data and dashboards into compelling business narratives. It's designed for analysts, product managers, executives, and anyone who needs to communicate data insights effectively.

## ✨ Key Features

### 🔌 Multi-Platform Data Connectivity
- **Tableau Integration** - Connect to Tableau Server or Online
- **Power BI Support** - Direct connection to Power BI Service
- **Looker Analytics** - Seamless Looker platform integration
- **File Upload** - Support for CSV, Excel, and JSON files
- **API Endpoints** - Connect to custom REST APIs

### 🤖 AI-Powered Story Generation
- **Smart Templates** - Pre-built templates for different use cases
- **Custom Tones** - Adjust writing style from formal to casual
- **Executive Summaries** - High-level insights for C-suite
- **Marketing Reports** - Campaign performance narratives
- **Sales Analysis** - Revenue and pipeline insights
- **Weekly Summaries** - Regular stakeholder updates

### 📈 Intelligent Analytics
- **KPI Detection** - Automatic identification of key metrics
- **Trend Analysis** - Year-over-year and month-over-month comparisons
- **Outlier Detection** - Identify unusual patterns in data
- **Data Quality Insights** - Missing data and distribution analysis
- **Interactive Charts** - Beautiful visualizations with Recharts

### 🎨 Modern UI/UX
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Mode** - Customizable theme preferences
- **Real-time Updates** - Live data processing and story generation
- **Export Options** - Download stories as Markdown or PDF
- **Collaboration** - Share and collaborate on reports

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/storylytics.git
   cd storylytics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage Guide

### 1. Connect Your Data
- Choose your data source (Tableau, Power BI, Looker, or file upload)
- Enter connection credentials or upload files
- Verify the connection is successful

### 2. Analyze Your Data
- Review automatically detected KPIs and trends
- Explore interactive charts and visualizations
- Identify key insights and patterns

### 3. Generate Your Story
- Select a template (Executive, Marketing, Sales, or Weekly)
- Choose your preferred writing tone
- Click "Generate Story" to create your narrative
- Copy, download, or share your generated report

## 🏗️ Architecture

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **OpenAI GPT-4** - AI story generation
- **Data Processing** - CSV, Excel, JSON parsing
- **Analytics Engine** - KPI detection and trend analysis

### AI Features
- **Template System** - Pre-built prompts for different use cases
- **Tone Customization** - Adjustable writing styles
- **Data Analysis** - Automatic insight generation
- **Story Enhancement** - Iterative improvement capabilities

## 🎨 Customization

### Adding New Templates
1. Edit `lib/ai-service.ts`
2. Add new template to `storyTemplates` array
3. Define system prompt and user prompt template
4. Update the UI components to include the new template

### Custom Data Connectors
1. Create new connector in `components/DataConnector.tsx`
2. Add connection logic for your platform
3. Implement data transformation functions
4. Update the data processing pipeline

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `app/globals.css` for custom styles
- Use the design system components for consistency

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for providing the GPT-4 API
- The Next.js team for the amazing framework
- Recharts for beautiful data visualizations
- Lucide for the comprehensive icon set

## 📞 Support

- **Documentation**: [docs.storylytics.com](https://docs.storylytics.com)
- **Issues**: [GitHub Issues](https://github.com/your-username/storylytics/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/storylytics/discussions)
- **Email**: support@storylytics.com

## 🔮 Roadmap

### v1.1 - Enhanced Analytics
- [ ] Advanced chart types
- [ ] Custom dashboard builder
- [ ] Real-time data streaming
- [ ] Advanced filtering options

### v1.2 - Collaboration Features
- [ ] Team workspaces
- [ ] Report sharing and commenting
- [ ] Version control for stories
- [ ] Approval workflows

### v1.3 - Enterprise Features
- [ ] SSO integration
- [ ] Advanced security features
- [ ] Custom branding
- [ ] API rate limiting

---

**Made with ❤️ by the Storylytics Team**

*Transform your data into stories that drive decisions.* 