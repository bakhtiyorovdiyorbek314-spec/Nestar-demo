import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { NextPage } from "next";
import { useRouter } from "next/router";

const PropertyDetail: NextPage = () => {
  const router = useRouter();
  const { productId } = router.query;
  return <div>PROPERTY DETAIL {productId}</div>;
};

export default withLayoutBasic(PropertyDetail);
