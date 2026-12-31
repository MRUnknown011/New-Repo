import BranchDetailView from '../components/BranchDetailView.jsx';
import { locationsContent } from '../data/locationsData.js';

export default function IndapurLocation() {
  return (
    <BranchDetailView
      branch={locationsContent.indapur}
      otherBranch={locationsContent.baramati}
    />
  );
}
