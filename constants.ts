
import { Project, Skill, Personality, BlogPost } from './types';

export const PERSONALITIES: Personality[] = [
    {
        id: 'ML_DATA_SCIENCE',
        title: "ML & Data Scientist",
        subtitle: "Insight & Prediction",
        description: "Transforming raw data into actionable intelligence through advanced statistical modeling and predictive analytics. Specialist in deep learning architectures and massive scale data processing.",
        image: "/images/ml-data-science.png",
        icon: "ri-database-2-line"
    },
    {
        id: 'RESEARCH_ENGINEER',
        title: "Research Engineer",
        subtitle: "State-of-the-Art Exploration",
        description: "Pushing boundaries of what's possible in AI through experimental architectures. Published researcher focused on neural network optimization and computer vision benchmarks.",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
        icon: "ri-microscope-line"
    },
    {
        id: 'AI_SYSTEM_ENGINEER',
        title: "AI System Engineer",
        subtitle: "Scalable Infrastructure",
        description: "Designing the backbone of intelligent systems. Expert in distributed systems, high-throughput inference engines, and robust MLOps pipelines for global scale.",
        image: "/images/ai-system-engineer.png",
        icon: "ri-cpu-line"
    }
];

export const PROJECTS: Project[] = [
    {
        id: 1,
        title: "Sentience Analytics",
        description: "A real-time sentiment analysis engine processing millions of social signals to predict market trends.",
        image: "https://picsum.photos/seed/ml1/800/600",
        tags: ["Python", "PyTorch", "Tableau"],
        link: "#",
        category: 'ML_DATA_SCIENCE'
    },
    {
        id: 2,
        title: "Biotech Discovery Lab",
        description: "Statistical models identifying high-potential chemical compounds for drug development acceleration.",
        image: "https://picsum.photos/seed/ml2/800/600",
        tags: ["R", "Scikit-Learn", "Pandas"],
        link: "#",
        category: 'ML_DATA_SCIENCE'
    },
    {
        id: 3,
        title: "Image Classification CNN",
        description: "Deep convolutional neural network for multi-class image classification with 95%+ accuracy on custom datasets.",
        image: "https://picsum.photos/seed/mlcnn/800/600",
        tags: ["TensorFlow", "Keras", "Computer Vision"],
        link: "#",
        category: 'MACHINE_LEARNING'
    },
    {
        id: 4,
        title: "Customer Churn Predictor",
        description: "Ensemble ML model predicting customer churn with interpretable feature importance and SHAP analysis.",
        image: "https://picsum.photos/seed/mlchurn/800/600",
        tags: ["XGBoost", "Random Forest", "SHAP"],
        link: "#",
        category: 'MACHINE_LEARNING'
    },
    {
        id: 5,
        title: "NLP Text Summarizer",
        description: "Transformer-based abstractive text summarization using fine-tuned BERT for document processing.",
        image: "https://picsum.photos/seed/mlnlp/800/600",
        tags: ["BERT", "Hugging Face", "NLP"],
        link: "#",
        category: 'MACHINE_LEARNING'
    },
    {
        id: 6,
        title: "Neural Synapse v2",
        description: "Experimental Transformer-based architecture achieving 15% reduction in parameter count with SOTA accuracy.",
        image: "https://picsum.photos/seed/res1/800/600",
        tags: ["Jax", "CUDA", "TensorFlow"],
        link: "#",
        category: 'RESEARCH_ENGINEER'
    },
    {
        id: 7,
        title: "Quantum GANs",
        description: "Exploring generative adversarial networks for synthetic data generation in quantum computing simulations.",
        image: "https://picsum.photos/seed/res2/800/600",
        tags: ["Python", "Research Paper", "LaTeX"],
        link: "#",
        category: 'RESEARCH_ENGINEER'
    },
    {
        id: 8,
        title: "Titan Inference Mesh",
        description: "Distributed inference system handling 100k+ RPS with sub-10ms latency for LLM deployments.",
        image: "https://picsum.photos/seed/sys1/800/600",
        tags: ["Go", "Kubernetes", "gRPC"],
        link: "#",
        category: 'AI_SYSTEM_ENGINEER'
    },
    {
        id: 9,
        title: "Vertex Edge AI",
        description: "Optimization toolkit for deploying heavy computer vision models on low-power IoT devices.",
        image: "https://picsum.photos/seed/sys2/800/600",
        tags: ["C++", "ONNX", "Edge Computing"],
        link: "#",
        category: 'AI_SYSTEM_ENGINEER'
    }
];

export const BLOG_POSTS: BlogPost[] = [
    {
        id: 1,
        title: "The Future of Latency: Edge Inference in 2025",
        excerpt: "Exploring the shift from centralized LLMs to localized, low-power inference engines on consumer devices.",
        date: "March 15, 2024",
        readTime: "8 min read",
        image: "https://picsum.photos/seed/blog1/800/500",
        category: "AI Systems",
        link: "#"
    },
    {
        id: 2,
        title: "Beyond Transformers: State Space Models Explained",
        excerpt: "A deep dive into Mamba and the next generation of sequence modeling that could replace Attention.",
        date: "Feb 28, 2024",
        readTime: "12 min read",
        image: "https://picsum.photos/seed/blog2/800/500",
        category: "Research",
        link: "#"
    },
    {
        id: 3,
        title: "Data Quality vs. Quantity: Lessons from SOTA Training",
        excerpt: "Why cleaning your dataset is 10x more effective than doubling your parameter count.",
        date: "Jan 12, 2024",
        readTime: "6 min read",
        image: "https://picsum.photos/seed/blog3/800/500",
        category: "Data Science",
        link: "#"
    }
];

export const SKILLS: Skill[] = [
    // Row 1: Machine Learning + Data Science
    {
        category: "Machine Learning Stack",
        items: ["PyTorch", "TensorFlow", "Scikit-Learn", "XGBoost", "Keras", "Feature Engineering", "Model Optimization"]
    },
    {
        category: "Data Science Stack",
        items: ["R Programming", "EDA", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Statistical Modeling"]
    },
    // Row 2: Research + Systems/Engineering
    {
        category: "Research & Analysis",
        items: ["Statistical Inference", "Neural Architecture Search", "Paper Implementation", "LaTeX", "Experimentation"]
    },
    {
        category: "Systems Stack & Engineering",
        items: ["Go", "Python", "Kubernetes", "Docker", "Triton Inference Server", "CUDA", "Distributed Systems", "MLOps"]
    }
];
