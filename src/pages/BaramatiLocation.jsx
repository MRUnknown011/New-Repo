import BranchDetailView from '../components/BranchDetailView.jsx';
import { locationsContent } from '../data/locationsData.js';

export default function BaramatiLocation() {
  return (
    <BranchDetailView
      branch={locationsContent.baramati}
      otherBranch={locationsContent.indapur}
    />
  );
}
