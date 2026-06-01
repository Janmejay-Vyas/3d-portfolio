export interface ProjectDetail {
  oneLiner: string;
  meta: string[];
  problem: string;
  approach: string;
  results: string;
  skills: string[];
  status?: string;
}

export interface Project {
  slug: string;
  title: string;
  tools: string;
  summary: string;
  outcome: string;
  artifacts: string;
  detail?: ProjectDetail;
}

export const projects: Project[] = [
  {
    slug: "hyperflow",
    title: "HyperFlow",
    tools:
      "Hierarchical hypergraphs, variational autoencoders, flow matching, atomic-level decoding",
    summary:
      "A generative model for reconstructing full protein conformational landscapes from a single input structure.",
    outcome:
      "On 1EGW, HyperFlow achieved RMSF correlation r = 0.999, contact map correlation r = 0.990, and side-chain dihedral correlations of 0.984 / 0.960. The current training set spans 50,000 conformers across 5 proteins.",
    artifacts: "Paper, poster, and code release coming soon.",
    detail: {
      oneLiner:
        "All-atom protein conformational ensemble generation from a single structure",
      meta: ["In progress", "PhD work", "Northeastern University"],
      problem:
        "Proteins function through dynamic conformational ensembles, not static structures. Molecular dynamics generates these ensembles but at compute costs that scale poorly to the proteome. HyperFlow is a generative model that produces all-atom conformational ensembles from a single PDB structure in seconds, without protein-specific retraining.",
      approach:
        "HyperFlow represents proteins as multi-scale graphs spanning atom, residue, and secondary-structure levels, encoded into a compact latent space. A generative flow model samples from this latent space and a decoder maps samples back to all-atom coordinates. The approach captures many-body geometric coupling that pairwise graph representations miss, and generalizes across proteins via a single trained model.",
      results:
        "Across 103 held-out proteins, HyperFlow generates ensembles that match MD reference at median TM-score 0.94, RMSF correlation 0.99, and all-atom RMSD 1.6 Å, at 0.8 seconds per generated conformer. On the β₂-adrenergic receptor (a GPCR), four of five canonical activation motifs are preserved in the generated ensembles, demonstrating that the model captures functionally-relevant structural switches rather than only geometric flexibility.",
      skills: [
        "PyTorch",
        "Generative modeling",
        "Flow matching",
        "VAEs",
        "Graph neural networks",
        "Structural biology",
        "Molecular dynamics analysis",
        "PyMOL",
        "Biopython",
      ],
      status:
        "Manuscript in preparation. Code release planned with publication.",
    },
  },
  {
    slug: "function-prediction",
    title: "Residue-Level Function Prediction",
    tools:
      "ProtT5 embeddings, MLPs, XGBoost, biologically rigorous validation",
    summary:
      "Sequence- and structure-aware models for predicting functional sites at the residue level.",
    outcome:
      "Current benchmarks exceed AUC 0.90 on a calcium-binding dataset with strict fold construction and low sequence identity between splits.",
    artifacts: "Detailed writeup and figures coming soon.",
  },
  {
    slug: "protein-structure-generation",
    title: "Conditional Protein Structure Generation",
    tools:
      "Generative modeling benchmarks, structural validity checks, function conditioning",
    summary:
      "An evaluation track for function-conditioned protein generation and viability assessment of novel structures.",
    outcome:
      "Benchmarks, model comparisons, and external artifacts will be added as the public materials are finalized.",
    artifacts: "Poster, benchmarks, and code coming soon.",
  },
];
