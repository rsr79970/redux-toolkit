import React, { useEffect, useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Flex,
  Layout,
  Menu,
  Row,
  Spin,
  theme,
  Typography,
} from "antd";
import {
  getProductsEntities,
  getProductsLoading,
  loadProductsList,
} from "../store/products.slice";
import { useAppDispatch, useAppSelector } from "../hooks/redux.hooks";
import { addToCart } from "../store/cart.slice";

const { Header, Sider, Content } = Layout;
const { Meta } = Card;

const ProductsPage: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const products = useAppSelector(getProductsEntities);
  const isLoading = useAppSelector(getProductsLoading);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadProductsList());
  }, [dispatch]);

  return (
    <Layout style={{ width: "100%", minHeight: "100vh", height: "100%" }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            {
              key: "1",
              icon: <UserOutlined />,
              label: "nav 1",
            },
            {
              key: "2",
              icon: <VideoCameraOutlined />,
              label: "nav 2",
            },
            {
              key: "3",
              icon: <UploadOutlined />,
              label: "nav 3",
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          {isLoading ? (
            <Flex
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Spin size="large" />
            </Flex>
          ) : (
            <Row gutter={[16, 16]}>
              {products.map((product) => (
                <Col span={4} key={product.id}>
                  <Card
                    hoverable
                    style={{
                      width: "100%",
                      height: "480px",
                      marginBottom: "12px",
                    }}
                    cover={
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        style={{ height: "100%" }}
                      />
                    }
                  >
                    <Meta
                      title={
                        product.title.length > 26
                          ? `${product.title.slice(0, 26)}...`
                          : product.title
                      }
                      description={
                        <Flex
                          vertical
                          gap={6}
                          justify="space-between"
                          style={{ minHeight: "120px" }}
                        >
                          <Typography.Text>
                            {product.description.length > 100
                              ? `${product.description.slice(0, 100)}...`
                              : product.description}
                          </Typography.Text>
                          <Typography.Text style={{ fontWeight: "bold" }}>
                            {product.price}$
                          </Typography.Text>

                          <Button onClick={() => dispatch(addToCart(product))} type="default" block>
                            Добавить в корзину
                          </Button>
                        </Flex>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Content>
      </Layout>
    </Layout>
  );
};

export default ProductsPage;
