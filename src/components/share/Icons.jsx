import {
  FaBars,
  FaTimes,
  FaStore,
  FaShoppingCart,
  FaPlus,
  FaMinus,
  FaTrash,
} from "react-icons/fa";

import { BsFillGridFill, BsList } from "react-icons/bs";

const IconWrapper = ({ icon: Icon, size = "medium", color = "", className = "" }) => {
  const sizeClasses = {
    big: "text-4xl",
    medium: "text-3xl",
  };

  return <Icon className={`${sizeClasses[size]} ${color} ${className}`} />;
};

const BsFillGridFillStyled = (props) => (
  <IconWrapper icon={BsFillGridFill} color="text-bg-black" {...props} />
);

const BsListStyled = (props) => (
  <IconWrapper icon={BsList} color="text-bg-black" {...props} />
);

const FaPlusStyled = (props) => (
  <IconWrapper icon={FaPlus} color="text-bg-yellow" {...props} />
);

const FaTrashStyled = (props) => (
  <IconWrapper icon={FaTrash} color="text-red-500" {...props} />
);

const FaMinusStyled = (props) => (
  <IconWrapper icon={FaMinus} color="text-red-500" {...props} />
);

const FaTimesStyled = (props) => (
  <IconWrapper icon={FaTimes} size="big" color="text-bg-beage" {...props} />
);

const FaBarsStyled = (props) => (
  <IconWrapper icon={FaBars} size="big" color="text-bg-black" {...props} />
);

const FaStoreStyled = (props) => (
  <IconWrapper icon={FaStore} size="big" color="text-bg-black" {...props} />
);

const FaShoppingCartStyled = (props) => (
  <IconWrapper icon={FaShoppingCart} size="medium" color="text-bg-beage" {...props} />
);

const Icons = {
  FaBarsStyled,
  FaTimesStyled,
  FaStoreStyled,
  FaShoppingCartStyled,
  FaPlusStyled,
  FaMinusStyled,
  BsFillGridFillStyled,
  FaTrashStyled,
  BsListStyled,
};

export default Icons;
